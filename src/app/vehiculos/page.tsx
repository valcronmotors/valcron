import Link from "next/link";
import { Suspense } from "react";
import { PageContainer, Section, SectionHeader } from "@/components/public/layout";
import { PageHero } from "@/components/public/PageHero";
import { CatalogSkeleton } from "@/components/public/InventorySkeleton";
import { VehicleCatalog, type CatalogFilters } from "@/components/public/VehicleCatalog";
import { InfoAccordion } from "@/components/public/InfoAccordion";
import { VisualStepSequence } from "@/components/public/VisualStory";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { EDITORIAL } from "@/lib/editorial-media";
import { loadAuctionCatalogVehicles } from "@/lib/public-inventory";
import { SITE, whatsappHref } from "@/lib/site";
import { publicPageMetadata } from "@/lib/seo";

export const metadata = publicPageMetadata({
  title: "Vehículos en venta en Santo Domingo Este",
  description:
    "Inventario propio de Valcron Motors: vehículos evaluados uno por uno, disponibles ahora y próximos en llegar a Valcron. Financiamiento disponible. Santo Domingo Este.",
  path: "/vehiculos",
});

const STEPS = [
  {
    step: "01",
    title: "Seleccionamos en EE. UU.",
    copy: "Modelos que conocemos, con historial y fotos revisadas.",
    image: {
      src: EDITORIAL.processSearch.src,
      alt: EDITORIAL.processSearch.alt,
      caption: EDITORIAL.processSearch.caption,
    },
  },
  {
    step: "02",
    title: "Evaluación Valcron",
    copy: "Daño leve confirmado; fuera daño estructural, inundación o fuego.",
    image: {
      src: EDITORIAL.processBrowse.src,
      alt: EDITORIAL.processBrowse.alt,
      caption: EDITORIAL.processBrowse.caption,
    },
  },
  {
    step: "03",
    title: "Compra a nombre de Valcron",
    copy: "La unidad entra como inventario propio del dealer.",
    image: {
      src: EDITORIAL.processQuote.src,
      alt: EDITORIAL.processQuote.alt,
      caption: EDITORIAL.processQuote.caption,
    },
  },
  {
    step: "04",
    title: "Transporte y aduana",
    copy: "Grúa, flete de 30 a 45 días, impuestos y primera placa gestionados por Valcron.",
    image: {
      src: EDITORIAL.processLogistics.src,
      alt: EDITORIAL.processLogistics.alt,
      caption: EDITORIAL.processLogistics.caption,
    },
  },
  {
    step: "05",
    title: "Venta en el dealer",
    copy: "Se vende en Santo Domingo Este, con financiamiento disponible.",
    image: {
      src: EDITORIAL.processSelect.src,
      alt: EDITORIAL.processSelect.alt,
      caption: EDITORIAL.processSelect.caption,
    },
  },
] as const;

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

type VehiculosSearchParams = {
  marca?: string;
  modelo?: string;
  ano?: string;
  precioMin?: string;
  precioMax?: string;
  q?: string;
  tipo?: string;
  titulo?: string;
  dano?: string;
  totalMin?: string;
  totalMax?: string;
  orden?: string;
};

function AuctionMarketplace({
  searchParams,
  inventory,
}: {
  searchParams: VehiculosSearchParams;
  inventory: Awaited<ReturnType<typeof loadAuctionCatalogVehicles>>;
}) {
  const filters: CatalogFilters = {
    listing: "auction",
    marca: firstParam(searchParams.marca),
    modelo: firstParam(searchParams.modelo),
    ano: firstParam(searchParams.ano),
    precioMin: firstParam(searchParams.precioMin),
    precioMax: firstParam(searchParams.precioMax),
    search: firstParam(searchParams.q),
    tipo: firstParam(searchParams.tipo),
    titulo: firstParam(searchParams.titulo),
    dano: firstParam(searchParams.dano),
    totalMin: firstParam(searchParams.totalMin),
    totalMax: firstParam(searchParams.totalMax),
  };
  const orden = firstParam(searchParams.orden);
  const initialSort = [
    "recent",
    "benefit",
    "sale",
    "total-asc",
    "total-desc",
    "year",
    "price-asc",
    "price-desc",
  ].includes(orden)
    ? orden
    : "recent";

  return (
    <VehicleCatalog
      catalogKind="auction"
      basePath="/vehiculos"
      initialVehicles={inventory.data}
      initialError={inventory.error}
      initialFilters={filters}
      initialSort={initialSort}
    />
  );
}

/**
 * Catálogo vacío (Reenfoque 2026-12-25): con el inventario propio en
 * rotación, la página no puede verse rota ni con controles sin
 * resultados. Panel claro y profesional: qué está pasando con el
 * inventario y los dos caminos reales — WhatsApp y los clasificados.
 */
function CatalogEmptyPanel() {
  return (
    <div className="mx-auto w-full max-w-[var(--content-wide)] px-[var(--page-gutter)]">
      <div
        className="border border-[#e4e6ea] bg-white px-6 py-10 text-left sm:px-10 sm:py-12"
        style={{ borderRadius: "var(--radius-card)" }}
      >
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#c44d03]">
          Inventario Valcron
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-[#08090b] sm:text-4xl">
          Nuestro inventario está rotando
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3a3d42]">
          Estamos preparando las próximas unidades de nuestro inventario
          propio. Parte del inventario está publicado en los clasificados
          y cada semana entran vehículos nuevos: por WhatsApp te
          confirmamos lo disponible ahora y lo próximo en llegar a
          Valcron.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={whatsappHref(
              "Hola Valcron, quiero saber qué vehículos tienen disponibles ahora.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            Preguntar por WhatsApp
          </a>
          <a
            href={SITE.supercarrosDealerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Ver en SuperCarros
          </a>
        </div>
        <ul className="mt-9 grid gap-4 border-t border-[#e8eaed] pt-6 text-sm font-semibold text-[#17191d] sm:grid-cols-3">
          <li>Vehículos evaluados uno por uno</li>
          <li>Financiamiento disponible</li>
          <li>Próximos en llegar a Valcron, cada semana</li>
        </ul>
      </div>
    </div>
  );
}

async function CatalogSection({
  searchParams,
}: {
  searchParams: VehiculosSearchParams;
}) {
  const inventory = await loadAuctionCatalogVehicles();
  if (inventory.data.length === 0 && !inventory.error) {
    return <CatalogEmptyPanel />;
  }
  return <AuctionMarketplace searchParams={searchParams} inventory={inventory} />;
}

export default async function VehiculosPage({
  searchParams,
}: {
  searchParams: Promise<VehiculosSearchParams>;
}) {
  const params = await searchParams;

  return (
    <main>
      <PageHero
        kicker="Inventario propio"
        title="Vehículos evaluados"
        subtitle="Lo disponible ahora y lo próximo en llegar a Valcron."
        compact
      />

      {/* Catálogo DE LADO A LADO (Gabriel, 2026-12-22): sin
          PageContainer — los controles del catálogo llevan su propio
          contenedor interno y la parrilla de vehículos ocupa todo el
          ancho de la pantalla. Con el catálogo vacío se muestra el
          panel de rotación en vez de controles sin resultados. */}
      <Section className="section-light bg-[#f7f8fa]" tight>
        <Suspense fallback={<CatalogSkeleton />}>
          <CatalogSection searchParams={params} />
        </Suspense>
      </Section>

      {/* Simplificación 2026-12-21: los bloques largos van en un acordeón
          colapsado al final; el listado de vehículos manda en la página. */}
      <Section className="section-light bg-white" tight>
        <PageContainer>
          <SectionHeader
            kicker="Más información"
            title="Así trabaja Valcron"
            subtitle="El detalle, para cuando lo quieras leer."
          />
          <div className="mt-8">
            <InfoAccordion
              items={[
                {
                  title: "¿Cómo llega un vehículo a nuestro inventario?",
                  content: (
                    <>
                      <VisualStepSequence steps={STEPS} tone="light" />
                      <div className="mt-8 flex flex-wrap gap-3">
                        <Link href="/como-funciona" className="btn-primary">
                          Ver el proceso completo
                        </Link>
                        <a
                          href={whatsappHref("Hola, quiero información sobre los vehículos en venta.")}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-whatsapp"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          Cotizar ahora
                        </a>
                      </div>
                    </>
                  ),
                },
                {
                  title: "Financiamiento",
                  content: (
                    <>
                      <p className="max-w-2xl text-sm leading-relaxed text-[#676a70]">
                        Te hacemos la gestión de venta con financiamiento con
                        bancos y financieras locales, según tu caso. Revisa la
                        calculadora de financiamiento para estimar tu cuota.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <Link href="/financiamiento" className="btn-primary">
                          Ver financiamiento
                        </Link>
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
  );
}
