import Link from "next/link";
import { Suspense } from "react";
import { CarFront } from "lucide-react";
import { PageContainer, Section, SectionHeader } from "@/components/public/layout";
import { PageHero } from "@/components/public/PageHero";
import { CatalogSkeleton } from "@/components/public/InventorySkeleton";
import { VehicleCatalog, type CatalogFilters } from "@/components/public/VehicleCatalog";
import { InfoAccordion } from "@/components/public/InfoAccordion";
import { VisualStepSequence } from "@/components/public/VisualStory";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { EDITORIAL } from "@/lib/editorial-media";
import { loadPublicVehicles } from "@/lib/public-inventory";
import { SITE, whatsappHref } from "@/lib/site";
import { publicPageMetadata } from "@/lib/seo";

export const metadata = publicPageMetadata({
  title: "Vehículos en venta en Santo Domingo Este",
  description:
    "Inventario propio de Valcron Motors: vehículos evaluados uno por uno, disponibles ahora y próximos en llegar a Valcron. Financiamiento disponible. Santo Domingo Este.",
  path: "/vehiculos",
  image: {
    url: EDITORIAL.processSearch.src,
    alt: EDITORIAL.processSearch.alt,
  },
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

function UnifiedCatalog({
  searchParams,
  inventory,
}: {
  searchParams: VehiculosSearchParams;
  inventory: Awaited<ReturnType<typeof loadPublicVehicles>>;
}) {
  const filters: CatalogFilters = {
    listing: "",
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
      catalogKind="all"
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
 * resultados. Panel claro y profesional con SOLO el título y los dos
 * caminos reales — WhatsApp y los clasificados (orden de Gabriel:
 * «solo deja el título», sin textos largos). En este único catálogo
 * irán tanto los vehículos disponibles como los próximos en llegar.
 */
function CatalogEmptyPanel() {
  return (
    <div className="mx-auto w-full max-w-[var(--content-wide)] px-[var(--page-gutter)]">
      <div
        className="border border-[#e4e6ea] bg-white px-6 py-10 text-left shadow-[0_24px_50px_-24px_rgba(10,42,94,0.30)] sm:px-10 sm:py-12"
        style={{ borderRadius: "var(--radius-card)" }}
      >
        <span
          className="inline-flex h-12 w-12 items-center justify-center rounded-full text-white"
          style={{ backgroundColor: "#e85d04" }}
          aria-hidden="true"
        >
          <CarFront className="h-6 w-6" />
        </span>
        <h2 className="mt-5 max-w-2xl font-display text-3xl font-bold tracking-tight text-[#08090b] sm:text-4xl">
          Nuestro inventario está rotando
        </h2>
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
      </div>
    </div>
  );
}

async function CatalogSection({
  searchParams,
}: {
  searchParams: VehiculosSearchParams;
}) {
  const inventory = await loadPublicVehicles();
  // Catálogo único: conviven disponibles y próximos en llegar; los
  // vendidos nunca se listan.
  const data = inventory.data.filter(
    (vehicle) => vehicle.availability !== "sold",
  );
  if (data.length === 0 && !inventory.error) {
    return <CatalogEmptyPanel />;
  }
  return (
    <UnifiedCatalog
      searchParams={searchParams}
      inventory={{ data, error: inventory.error }}
    />
  );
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
