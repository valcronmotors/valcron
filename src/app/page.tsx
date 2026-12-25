import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeAvailableNow } from "@/components/home/HomeAvailableNow";
import { HomeShowcase, sortFeaturedVehicles } from "@/components/home/HomeShowcase";
import { HomeHowItWorks } from "@/components/home/HomeHowItWorks";
import { HomeEvaluation } from "@/components/home/HomeEvaluation";
import { HomeCredentials } from "@/components/home/HomeCredentials";
import { HomeFinalCta } from "@/components/home/HomeFinalCta";
import { filterAuctionCatalogVehicles } from "@/lib/catalogs";
import type { ImportSearchOptions } from "@/components/home/HomeImportSearch";
import { loadAuctionCatalogVehicles } from "@/lib/public-inventory";
import { formatPublicVehicleModel } from "@/lib/vehicles/vehicle-formatters";
import { parseQuoteBreakdown } from "@/lib/vehicles/quote-breakdown";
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
  vehicles: Awaited<ReturnType<typeof loadAuctionCatalogVehicles>>["data"],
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
  // borde. El catálogo real alimenta el buscador del hero y la cinta
  // de destacados. El hero es el banner diseñado de Gabriel (Honda
  // CR-V Hybrid, fondo blanco y panel naranja), una pieza completa
  // sin texto encima. Fuera los bloques de accesos por tipo/marca con
  // conteos y la línea de conteo del hero.
  const auctions = await loadAuctionCatalogVehicles();
  const searchOptions = buildSearchOptions(auctions.data);
  const featured = sortFeaturedVehicles(
    filterAuctionCatalogVehicles(auctions.data),
  );
  // Orden de Gabriel (2026-12-23): en «Oportunidades evaluadas una por
  // una» SOLO entran vehículos evaluados — desglose completo válido (el
  // bloque «Evaluación Valcron» de la ficha se construye de él) y foto
  // de portada. Un vehículo sin evaluación completa no se destaca.
  const showcaseVehicles = featured
    .filter(
      (vehicle) =>
        parseQuoteBreakdown(vehicle.description) != null &&
        Boolean(vehicle.images?.[0]?.url),
    )
    .slice(0, 8);

  return (
    <>
      <JsonLd data={autoDealerJsonLd()} />
      <main>
        <HomeHero searchOptions={searchOptions} />
        <HomeAvailableNow />
        <HomeShowcase vehicles={showcaseVehicles} error={auctions.error} />
        <HomeEvaluation />
        <HomeHowItWorks />
        <HomeCredentials />
        <HomeFinalCta />
      </main>
    </>
  );
}
