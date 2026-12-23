import type { Metadata } from "next";
import { HomeFeaturedList } from "@/components/home/HomeFeaturedList";
import { HomeQuickAccess } from "@/components/home/HomeQuickAccess";
import { HomeHowItWorks } from "@/components/home/HomeHowItWorks";
import { HomeFinalCta } from "@/components/home/HomeFinalCta";
import { HomeTrust } from "@/components/home/HomeTrust";
import HomeTeam from "@/components/public/HomeTeam";
import { HomeImportContent } from "@/components/home/HomeImport";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeCredentials } from "@/components/home/HomeCredentials";
import { HomeBrandCarousel } from "@/components/home/HomeBrandCarousel";
import { HomeBenefits } from "@/components/home/HomeBenefits";
import { PaymentStages } from "@/components/public/PaymentStages";
import { InfoAccordion } from "@/components/public/InfoAccordion";
import { PageContainer, Section, SectionHeader } from "@/components/public/layout";
import { filterAuctionCatalogVehicles } from "@/lib/catalogs";
import { HomeModelSpotlight } from "@/components/home/HomeModelSpotlight";
import type { ImportSearchOptions } from "@/components/home/HomeImportSearch";
import { loadAuctionCatalogVehicles } from "@/lib/public-inventory";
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
  // Catálogo de vehículos para importar completo: alimenta el buscador del hero, los accesos rápidos y la lista
  // destacada (12 vehículos, 3 columnas × 4). Sin inventario local (Fase 1).
  const auctions = await loadAuctionCatalogVehicles();
  const searchOptions = buildSearchOptions(auctions.data);
  const liveAuctions = filterAuctionCatalogVehicles(auctions.data);
  // Sin «desde US$…»: el menor precio suelto no es un
  // precio de compra y destruía la confianza (auditoría 2026-12-21).
  const heroStats = {
    count: liveAuctions.length,
  };

  return (
    <>
      <JsonLd data={autoDealerJsonLd()} />
      <main>
        <HomeHero searchOptions={searchOptions} stats={heroStats} />
        <HomeBrandCarousel />
        <HomeQuickAccess vehicles={liveAuctions} />
        <HomeFeaturedList vehicles={auctions.data} error={auctions.error} />
        <HomeCredentials />
        <HomeBenefits />
        <HomeHowItWorks />
        <HomeModelSpotlight />
        <HomeFinalCta />
        <HomeTrust />
        <HomeTeam />
        {/* Simplificación 2026-12-21: las secciones largas de proceso van
            en un acordeón colapsado al final de la home; arriba mandan el
            hero, las ventajas cortas y los vehículos destacados. */}
        <Section className="section-light bg-[#f7f8fa]" tight>
          <PageContainer>
            <SectionHeader
              kicker="Más información"
              title="Cómo importar con Valcron"
              subtitle="El proceso completo y los pagos por etapas, para cuando los quieras leer."
            />
            <div className="mt-8">
              <InfoAccordion
                items={[
                  {
                    title: "Importación por encargo, paso a paso",
                    content: <HomeImportContent />,
                  },
                  {
                    title: "Así pagas tu importación, por etapas",
                    content: (
                      <>
                        <p className="text-sm leading-relaxed text-[#676a70]">
                          Sin pagos a ciegas: cada etapa se paga cuando toca y cubre exactamente lo que dice.
                        </p>
                        <div className="mt-5">
                          <PaymentStages variant="compact" withImages />
                        </div>
                      </>
                    ),
                  },
                ]}
              />
            </div>
          </PageContainer>
        </Section>
      </main>
    </>
  );
}
