import Link from "next/link";
import { notFound } from "next/navigation";
import { PageContainer, Section, SectionHeader } from "@/components/public/layout";
import { PageHero } from "@/components/public/PageHero";
import { VehicleCard } from "@/components/public/VehicleCard";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { PAGE_HERO_ALTS, PAGE_HERO_IMAGES } from "@/lib/hero-media";
import { MODEL_PAGES, modelMatches, modelPageBySlug } from "@/lib/model-pages";
import { loadAuctionCatalogVehicles } from "@/lib/public-inventory";
import { catalogMake, catalogModel } from "@/lib/public-filters";
import { publicPageMetadata } from "@/lib/seo";
import { whatsappHref } from "@/lib/site";

export function generateStaticParams() {
  return MODEL_PAGES.map((page) => ({ modelo: page.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ modelo: string }>;
}) {
  const { modelo } = await params;
  const page = modelPageBySlug(modelo);
  if (!page) return {};
  return publicPageMetadata({
    title: `Importar ${page.display} desde USA a RD`,
    description: `Importa tu ${page.display} desde las subastas de EE. UU. con Valcron Motors: precio de subasta, costo total estimado puesto en RD y entrega con primera placa.`,
    path: `/importar/${page.slug}`,
  });
}

export default async function ImportarModeloPage({
  params,
}: {
  params: Promise<{ modelo: string }>;
}) {
  const { modelo } = await params;
  const page = modelPageBySlug(modelo);
  if (!page) notFound();

  const catalogue = await loadAuctionCatalogVehicles();
  const available = catalogue.data.filter(
    (vehicle) =>
      catalogMake(vehicle).toLowerCase() === page.make.toLowerCase() &&
      modelMatches(catalogModel(vehicle), page.model),
  );
  const catalogHref = `/subastas?marca=${encodeURIComponent(page.make)}&modelo=${encodeURIComponent(page.model)}`;
  const others = MODEL_PAGES.filter((item) => item.slug !== page.slug);

  return (
    <main>
      <PageHero
        kicker="Importación por encargo"
        title={`Importar ${page.display} desde USA a RD`}
        subtitle={`Elige tu ${page.display} en Copart o IAAI, aprueba el presupuesto y recíbelo en República Dominicana con su primera placa. Tú eres el dueño desde la compra; Valcron gestiona todo el proceso.`}
        image={PAGE_HERO_IMAGES.subastas}
        imageAlt={PAGE_HERO_ALTS.subastas}
      />

      <Section className="section-light bg-white">
        <PageContainer>
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#08090b]">
              ¿Por qué importar la {page.display}?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3a3d42]">{page.blurb}</p>
            <p className="mt-4 text-base leading-relaxed text-[#3a3d42]">
              El precio publicado de cada lote es su precio en subasta. El costo
              total puesto en RD —flete, impuestos, primera placa y gestión— se
              estima en la calculadora y se confirma por WhatsApp antes de
              pujar: sin tu aprobación del monto máximo, no se compra.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappHref(
                  `Hola, quiero importar un ${page.display} desde Estados Unidos.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Cotizar mi {page.model} por WhatsApp
              </a>
              <Link href="/calculadoras/importacion" className="btn-secondary">
                Calcular el costo total puesto en RD
              </Link>
            </div>
          </div>
        </PageContainer>
      </Section>

      <Section className="section-light bg-[#f7f8fa]">
        <PageContainer>
          <SectionHeader
            kicker="Disponibles ahora"
            title={`${page.display} en subasta`}
            subtitle={
              available.length
                ? "Unidades publicadas ahora mismo. Cada tarjeta muestra solo el precio de subasta; el desglose completo está en su ficha."
                : "Ahora mismo no hay unidades publicadas de este modelo. Escríbenos y lo buscamos en las próximas subastas."
            }
          />
          {available.length ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {available.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          ) : null}
          <div className="mt-8">
            <Link
              href={catalogHref}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-[#a54d1c] underline underline-offset-4"
            >
              Ver todas las {page.display} en el catálogo de subastas
            </Link>
          </div>
        </PageContainer>
      </Section>

      <Section className="section-light bg-white">
        <PageContainer>
          <SectionHeader kicker="Seguir explorando" title="Otros modelos para importar" />
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/importar/${item.slug}`}
                  className="inline-flex rounded-full border border-[#d8dbe0] bg-[#f8f9fa] px-4 py-2 text-sm font-semibold text-[#08090b] transition hover:border-[#08090b]"
                >
                  Importar {item.display}
                </Link>
              </li>
            ))}
          </ul>
        </PageContainer>
      </Section>
    </main>
  );
}
