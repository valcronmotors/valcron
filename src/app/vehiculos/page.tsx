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
  title: "Vehículos para importar de EE. UU. a República Dominicana",
  description:
    "Vehículos seleccionados por Valcron en EE. UU. (Copart e IAA), con precio fijo y el total puesto en RD. Cotización clara. Santo Domingo Este.",
  path: "/vehiculos",
});

const STEPS = [
  {
    step: "01",
    title: "Dinos qué vehículo buscas",
    copy: "Marca, modelo, año y presupuesto.",
    image: {
      src: EDITORIAL.processSearch.src,
      alt: EDITORIAL.processSearch.alt,
      caption: EDITORIAL.processSearch.caption,
    },
  },
  {
    step: "02",
    title: "Revisamos opciones disponibles",
    copy: "Lotes publicados en plataformas de mercado.",
    image: {
      src: EDITORIAL.processBrowse.src,
      alt: EDITORIAL.processBrowse.alt,
      caption: EDITORIAL.processBrowse.caption,
    },
  },
  {
    step: "03",
    title: "Preparamos la cotización",
    copy: "Costos y pasos antes de avanzar.",
    image: {
      src: EDITORIAL.processQuote.src,
      alt: EDITORIAL.processQuote.alt,
      caption: EDITORIAL.processQuote.caption,
    },
  },
  {
    step: "04",
    title: "Seleccionas la unidad",
    copy: "Tú decides con información clara.",
    image: {
      src: EDITORIAL.processSelect.src,
      alt: EDITORIAL.processSelect.alt,
      caption: EDITORIAL.processSelect.caption,
    },
  },
  {
    step: "05",
    title: "Coordinamos el proceso contratado",
    copy: "Logística y cierre según lo acordado.",
    image: {
      src: EDITORIAL.processLogistics.src,
      alt: EDITORIAL.processLogistics.alt,
      caption: EDITORIAL.processLogistics.caption,
    },
  },
] as const;

const PLATFORMS = [
  {
    name: "Copart",
    copy: "Publicaciones y fotos de lote. Fuente de mercado, no socio.",
  },
  {
    name: "IAA",
    copy: "Otra plataforma de compra en EE. UU. Revisamos datos antes de avanzar.",
  },
];

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

async function AuctionMarketplace({
  searchParams,
}: {
  searchParams: Promise<{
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
  }>;
}) {
  const params = await searchParams;
  const inventory = await loadAuctionCatalogVehicles();
  const filters: CatalogFilters = {
    listing: "auction",
    marca: firstParam(params.marca),
    modelo: firstParam(params.modelo),
    ano: firstParam(params.ano),
    precioMin: firstParam(params.precioMin),
    precioMax: firstParam(params.precioMax),
    search: firstParam(params.q),
    tipo: firstParam(params.tipo),
    titulo: firstParam(params.titulo),
    dano: firstParam(params.dano),
    totalMin: firstParam(params.totalMin),
    totalMax: firstParam(params.totalMax),
  };
  const orden = firstParam(params.orden);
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

export default function VehiculosPage({
  searchParams,
}: {
  searchParams: Promise<{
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
  }>;
}) {
  return (
    <main>
      <PageHero
        kicker="Vehículos para importar"
        title="Vehículos para importar de EE. UU."
        compact
      />

      {/* Catálogo DE LADO A LADO (Gabriel, 2026-12-22): sin
          PageContainer — los controles del catálogo llevan su propio
          contenedor interno y la parrilla de vehículos ocupa todo el
          ancho de la pantalla. */}
      <Section className="section-light bg-[#f7f8fa]" tight>
        <Suspense fallback={<CatalogSkeleton />}>
          <AuctionMarketplace searchParams={searchParams} />
        </Suspense>
      </Section>

      {/* Simplificación 2026-12-21: los bloques largos van en un acordeón
          colapsado al final; el listado de vehículos manda en la página. */}
      <Section className="section-light bg-white" tight>
        <PageContainer>
          <SectionHeader
            kicker="Más información"
            title="Proceso y plataformas"
            subtitle="El detalle, para cuando lo quieras leer."
          />
          <div className="mt-8">
            <InfoAccordion
              items={[
                {
                  title: "¿Cómo funciona la compra en EE. UU.?",
                  content: (
                    <>
                      <VisualStepSequence steps={STEPS} tone="light" />
                      <div className="mt-8 flex flex-wrap gap-3">
                        <Link href="/solicitar-vehiculo" className="btn-primary">
                          Solicitar vehículo
                        </Link>
                        <a
                          href={whatsappHref("Hola, quiero información sobre los vehículos para importar.")}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-whatsapp"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          Cotizar por WhatsApp
                        </a>
                      </div>
                    </>
                  ),
                },
                {
                  title: "Copart e IAA como referencia",
                  content: (
                    <>
                      <p className="text-sm leading-relaxed text-[#676a70]">
                        {SITE.shortName} no es socio, partner ni afiliado de esas compañías.
                      </p>
                      <div className="mt-5 grid gap-3 md:grid-cols-2">
                        {PLATFORMS.map((item) => (
                          <article
                            key={item.name}
                            className="border border-[#e4e6ea] bg-white p-5 md:p-6"
                            style={{ borderRadius: "var(--radius-card)" }}
                          >
                            <p className="kicker !text-[#676a70]">Plataforma</p>
                            <h3 className="mt-2 font-display text-xl font-semibold text-[#08090b]">{item.name}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-[#676a70]">{item.copy}</p>
                          </article>
                        ))}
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
