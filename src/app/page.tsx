import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeSorteoBand } from "@/components/home/HomeSorteoBand";
import { HomeAvailableNow } from "@/components/home/HomeAvailableNow";
import { HomeHowItWorks } from "@/components/home/HomeHowItWorks";
import { HomeFinancingTeaser } from "@/components/home/HomeFinancingTeaser";
import { HomeEvaluation } from "@/components/home/HomeEvaluation";
import { HomeCredentials } from "@/components/home/HomeCredentials";
import { HomeFinalCta } from "@/components/home/HomeFinalCta";
import type { ImportSearchOptions } from "@/components/home/HomeImportSearch";
import { loadPublicVehicles } from "@/lib/public-inventory";
import {
  isAuctionCatalogVehicle,
  isLocalStockVehicle,
} from "@/lib/catalogs";
import { formatPublicVehicleModel } from "@/lib/vehicles/vehicle-formatters";
import { SITE, autoDealerJsonLd } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";

// Velocidad (2026-12-22): ISR de 60 s, alineado con la caché del catálogo
// público (PUBLIC_INVENTORY_REVALIDATE_SECONDS). La home no lee cookies,
// headers ni searchParams: con tráfico de campaña se sirve desde el borde
// en vez de renderizar Supabase en cada visita.
export const revalidate = 60;

export const metadata: Metadata = {
  title: {
    absolute:
      "Dealer en Santo Domingo Este | Vehículos en venta | Valcron Motors",
  },
  description: SITE.valueProposition,
  alternates: { canonical: "/" },
  openGraph: {
    locale: "es_DO",
    type: "website",
    siteName: SITE.shortName,
    title: "Dealer en Santo Domingo Este | Valcron Motors",
    description: SITE.valueProposition,
    url: SITE.url,
    images: [
      {
        url: "/api/public/social-image?v=20261110",
        width: 1200,
        height: 630,
        alt: "Valcron Motors — dealer en Santo Domingo Este",
      },
    ],
  },
};

function buildSearchOptions(
  vehicles: Awaited<ReturnType<typeof loadPublicVehicles>>["data"],
): ImportSearchOptions {
  const modelsByMake = new Map<string, Set<string>>();
  for (const vehicle of vehicles) {
    const make = (vehicle.make || vehicle.marca || "").trim();
    const model = formatPublicVehicleModel(vehicle.model || vehicle.modelo);
    if (!make) continue;
    const set = modelsByMake.get(make) ?? new Set<string>();
    if (model) set.add(model);
    modelsByMake.set(make, set);
  }
  const makes = [...modelsByMake.keys()].sort((a, b) =>
    a.localeCompare(b, "es"),
  );
  return {
    makes,
    modelsByMake: Object.fromEntries(
      makes.map((make) => [
        make,
        [...(modelsByMake.get(make) ?? [])].sort((a, b) =>
          a.localeCompare(b, "es"),
        ),
      ]),
    ),
  };
}

export default async function Home() {
  // Rediseño 2026-12-22 (orden de Gabriel): home visual, de borde a
  // borde. El catálogo único alimenta el buscador del hero. El hero
  // es el banner diseñado de Gabriel (Honda
  // CR-V Hybrid, fondo blanco y panel naranja), una pieza completa
  // sin texto encima. Fuera los bloques de accesos por tipo/marca con
  // conteos y la línea de conteo del hero.
  // Catálogo ÚNICO (Gabriel, 2026-12-25): un solo inventario en
  // /vehiculos — los disponibles en el dealer y los próximos en
  // llegar conviven en la misma lista. La home ya no tiene vitrina
  // separada de «Próximos en llegar»: la banda «Inventario Listo
  // Para Entrega» apunta a ese único catálogo, que también alimenta
  // el buscador del hero.
  const inventory = await loadPublicVehicles();
  const searchOptions = buildSearchOptions(inventory.data);
  // Catálogo también en la home (orden de Gabriel, 2026-12-26): la banda
  // «Inventario destacado» muestra las tarjetas del catálogo único, no
  // solo los botones — mismos vehículos visibles que en /vehiculos.
  const catalogVehicles = inventory.data.filter(
    (vehicle) =>
      vehicle.availability !== "sold" &&
      (isLocalStockVehicle(vehicle) || isAuctionCatalogVehicle(vehicle)),
  );

  return (
    <>
      <JsonLd data={autoDealerJsonLd()} />
      <main>
        <HomeHero searchOptions={searchOptions} />
        <HomeSorteoBand />
        <HomeAvailableNow vehicles={catalogVehicles} />
        <HomeEvaluation />
        <HomeHowItWorks />
        <HomeFinancingTeaser />
        <HomeCredentials />
        <HomeFinalCta />
      </main>
    </>
  );
}
