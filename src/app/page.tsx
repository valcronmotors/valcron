import type { Metadata } from "next";
import { HomeFeaturedList } from "@/components/home/HomeFeaturedList";
import { HomeFinalCta } from "@/components/home/HomeFinalCta";
import { HomeTrust } from "@/components/home/HomeTrust";
import HomeTeam from "@/components/public/HomeTeam";
import { HomeImport } from "@/components/home/HomeImport";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeCredentials } from "@/components/home/HomeCredentials";
import { HomeBrandCarousel } from "@/components/home/HomeBrandCarousel";
import { HomeBenefits } from "@/components/home/HomeBenefits";
import { PaymentStagesSection } from "@/components/public/PaymentStages";
import { HomeVideos } from "@/components/home/HomeVideos";
import { filterAuctionCatalogVehicles } from "@/lib/catalogs";
import { auctionPriceLabel } from "@/lib/auction-price";
import { HomeModelSpotlight } from "@/components/home/HomeModelSpotlight";
import type { ImportSearchOptions } from "@/components/home/HomeImportSearch";
import { loadAuctionCatalogVehicles } from "@/lib/public-inventory";
import { formatPublicVehicleModel } from "@/lib/vehicles/vehicle-formatters";
import { SITE, autoDealerJsonLd } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";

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
  // Catálogo de subasta completo: alimenta el buscador del hero y la lista
  // destacada (12 vehículos, 3 columnas × 4). Sin inventario local (Fase 1).
  const auctions = await loadAuctionCatalogVehicles();
  const searchOptions = buildSearchOptions(auctions.data);
  const liveAuctions = filterAuctionCatalogVehicles(auctions.data);
  const pricedAuctions = liveAuctions
    .map((vehicle) => vehicle.pricing.auctionPriceUsd ?? 0)
    .filter((price) => price > 0);
  const heroStats = {
    count: liveAuctions.length,
    minPriceLabel: pricedAuctions.length
      ? auctionPriceLabel(Math.min(...pricedAuctions))
      : null,
  };

  return (
    <>
      <JsonLd data={autoDealerJsonLd()} />
      <main>
        <HomeHero searchOptions={searchOptions} stats={heroStats} />
        <HomeBrandCarousel />
        <HomeFeaturedList vehicles={auctions.data} error={auctions.error} />
        <HomeCredentials />
        <HomeBenefits />
        <HomeImport />
        <PaymentStagesSection />
        <HomeVideos />
        <HomeModelSpotlight />
        <HomeFinalCta />
        <HomeTrust />
        <HomeTeam />
      </main>
    </>
  );
}
