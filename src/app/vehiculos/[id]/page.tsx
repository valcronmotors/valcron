import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import type { PublicVehicle } from "@/types/vehicle";
import {
  PUBLIC_INVENTORY_CACHE_TAG,
  PUBLIC_INVENTORY_REVALIDATE_SECONDS,
} from "@/lib/public-cache";
import { createAnonClient } from "@/utils/supabase/anon";
import { notFound, permanentRedirect } from "next/navigation";
import { PublicVehicleDetail } from "@/components/public/PublicVehicleDetail";
import { JsonLd } from "@/components/seo/JsonLd";
import { loadPublicVehicleById } from "@/lib/public-inventory";
import { isAuctionCatalogVehicle, isLocalStockVehicle } from "@/lib/catalogs";
import { SITE } from "@/lib/site";
import { absoluteUrl, breadcrumbJsonLd, publicPageMetadata, vehicleJsonLd } from "@/lib/seo";
import { getSimilarVehicles } from "@/lib/vehicles/adapter";
import {
  vehicleDisplayTitle,
  vehicleSeoDescription,
  type VinDerivedSpecs,
} from "@/lib/vehicles/vehicle-formatters";
import { isVehicleUuid, vehiclePath } from "@/lib/vehicles/vehicle-slugs";


/**
 * Datos públicos derivados del VIN vía vPIC (NHTSA) para completar la tabla de
 * especificaciones cuando el registro no los trae (carrocería, cilindros, HP).
 * Cualquier fallo devuelve null y la ficha se muestra solo con datos del registro.
 */
async function loadVinSpecs(vehicle: PublicVehicle): Promise<VinDerivedSpecs | null> {
  const vin = vehicle.vin?.trim().toUpperCase() ?? "";
  if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(vin)) return null;
  try {
    const response = await fetch(
      `https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValuesExtended/${encodeURIComponent(vin)}?format=json`,
      { signal: AbortSignal.timeout(3500), next: { revalidate: 86400 } },
    );
    if (!response.ok) return null;
    const payload = (await response.json()) as { Results?: Array<Record<string, unknown>> };
    const result = payload.Results?.[0];
    if (!result) return null;
    const clean = (value: unknown) => {
      if (typeof value !== "string") return null;
      const trimmed = value.trim();
      return !trimmed || trimmed === "Not Applicable" ? null : trimmed;
    };
    const horsepower = clean(result.EngineHP);
    return {
      bodyClass: clean(result.BodyClass),
      cylinders: clean(result.EngineCylinders),
      horsepower: horsepower ? `${horsepower} hp` : null,
    };
  } catch {
    return null;
  }
}

// RLS exposes only this approved boolean for an already-public auction vehicle.
const loadAuctionRunAndDriveById = unstable_cache(
  async (vehicleId: string) => {
    const { data, error } = await createAnonClient()
      .from("auction_public_facts")
      .select("run_and_drive")
      .eq("vehicle_id", vehicleId)
      .limit(1)
      .abortSignal(AbortSignal.timeout(5000))
      .maybeSingle();
    if (error) {
      console.error("auction public run-and-drive lookup failed", error.code);
      return false;
    }
    return data?.run_and_drive === true;
  },
  ["auction-run-and-drive-v1"],
  {
    revalidate: PUBLIC_INVENTORY_REVALIDATE_SECONDS,
    tags: [PUBLIC_INVENTORY_CACHE_TAG],
  },
);

async function loadAuctionRunAndDrive(vehicle: PublicVehicle) {
  if (!vehicle.published || vehicle.listingKind !== "auction") return false;
  return loadAuctionRunAndDriveById(vehicle.id);
}

// Velocidad (2026-12-22): ISR de 60 s, alineado con la caché del catálogo
// público. Las fichas son el destino de los anuncios: tras la primera
// visita se sirven desde el borde en vez de consultar Supabase (y vPIC)
// en cada clic. La ventana de 60 s es la misma frescura ya aceptada para
// el catálogo (un vendido puede tardar ≤60 s en reflejarse).
export const revalidate = 60;

// Sin generateStaticParams la ruta [id] no entra a la caché de rutas
// aunque exporte revalidate. Se exporta devolviendo [] a propósito: las
// fichas se generan bajo demanda en el primer request y quedan cacheadas
// con la misma ventana de 60 s (dynamicParams por defecto). Prerenderizar
// las ~80 fichas en el build se probó el 2026-12-22 y el build de Vercel
// quedó colgado en la generación estática (>20 min, sin estado), así que
// no se prerenderiza ninguna: el build queda rápido como antes.
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const result = await loadPublicVehicleById(id);
  if (!result.data) {
    return { title: "Vehículo" };
  }
  const title = vehicleDisplayTitle(result.data);
  const image = result.data.images[0]?.url ?? result.data.fotosUrls[0];
  const imageUrl = image ? (image.startsWith("http") ? image : absoluteUrl(image)) : undefined;
  return {
    ...publicPageMetadata({
      title,
      description: vehicleSeoDescription(result.data),
      path: vehiclePath(result.data.slug),
    }),
    robots: { index: true, follow: true },
    openGraph: {
      title: `${title} | ${SITE.shortName}`,
      description: vehicleSeoDescription(result.data),
      url: absoluteUrl(vehiclePath(result.data.slug)),
      locale: "es_DO",
      siteName: SITE.shortName,
      type: "website",
      images: imageUrl ? [{ url: imageUrl, alt: title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: vehicleSeoDescription(result.data),
      images: imageUrl ? [imageUrl] : undefined,
    },
  };
}

export default async function SubastaDetallePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await loadPublicVehicleById(id);
  if (!result.data) {
    notFound();
  }

  // Reenfoque 2026-12-26: el website es la vitrina del inventario propio;
  // las fichas locales viven aquí igual que las de subasta (antes esta
  // ruta redirigía las locales al listado y el botón «Ver detalle» no
  // llevaba a ninguna ficha).

  if (isVehicleUuid(id) && result.data.slug !== id) {
    permanentRedirect(vehiclePath(result.data.slug));
  }

  const [similar, runAndDrive, vinSpecs] = await Promise.all([
    getSimilarVehicles(result.data, 8),
    loadAuctionRunAndDrive(result.data),
    loadVinSpecs(result.data),
  ]);
  // Similares del mismo tipo de catálogo que la ficha abierta.
  const similarAuctions = (
    isAuctionCatalogVehicle(result.data)
      ? similar.data.filter(isAuctionCatalogVehicle)
      : similar.data.filter(isLocalStockVehicle)
  ).slice(0, 4);
  const title = vehicleDisplayTitle(result.data);

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Vehículos", path: "/vehiculos" },
          { name: title, path: vehiclePath(result.data.slug) },
        ])}
      />
      <JsonLd data={vehicleJsonLd(result.data)} />
      <PublicVehicleDetail vehicle={result.data} similar={similarAuctions} auctionRunAndDrive={runAndDrive} vinSpecs={vinSpecs} />
    </main>
  );
}
