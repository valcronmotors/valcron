import Image from "next/image";
import Link from "next/link";
import { PageContainer, Section, SectionHeader } from "@/components/public/layout";
import { PageHero } from "@/components/public/PageHero";
import { PaymentStages } from "@/components/public/PaymentStages";
import { InfoAccordion } from "@/components/public/InfoAccordion";
import { VehicleCard } from "@/components/public/VehicleCard";
import { VisualMedia } from "@/components/public/VisualStory";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { PAGE_HERO_ALTS, PAGE_HERO_IMAGES } from "@/lib/hero-media";
import { loadAuctionCatalogVehicles } from "@/lib/public-inventory";
import { publicPageMetadata } from "@/lib/seo";
import { SITE, whatsappHref } from "@/lib/site";

export const metadata = publicPageMetadata({
  title: "Importa para tu dealer",
  description:
    "Dealers de República Dominicana: importen desde Copart e IAAI con la gestión de Valcron Motors y quédense con el margen del importador. Gestión única de US$1,000 por toda la gestión.",
  path: "/dealers",
});

const STEPS = [
  {
    title: "Eliges las unidades",
    text: "Nos dices marca, modelo, año y presupuesto, o nos pasas los lotes de Copart/IAAI que ya identificaste. Revisamos título, daño, millaje y ubicación del patio antes de ofertar.",
  },
  {
    title: "Apruebas el presupuesto",
    text: "Te presentamos el costo estimado por unidad con el techo de puja. Sin tu aprobación del monto máximo, no se puja.",
  },
  {
    title: "Compra y transporte",
    text: "Compramos a tu nombre, retiramos del patio y movemos la unidad al puerto: grúa en EE. UU. y flete marítimo a República Dominicana.",
  },
  {
    title: "Aduana y primera placa",
    text: "Despacho ante la DGA, liquidación de impuestos y gestión de la primera placa, con los documentos del expediente en regla.",
  },
  {
    title: "Entrega lista para vender",
    text: "Recibes la unidad en Santo Domingo Este con su expediente completo, lista para tu piso de ventas.",
  },
] as const;

const DEALER_PROGRAM = [
  {
    title: "Compra a su nombre desde la subasta",
    text: "La factura de Copart/IAAI y el Bill of Lading salen a nombre de su dealer, no de Valcron.",
    image: {
      src: "/marketing/firma-compra-nombre.jpg",
      alt: "Documentos de compra de un vehículo en subasta a nombre del dealer",
    },
  },
  {
    title: "Seguimiento en vivo de su unidad",
    text: "Estado por etapa: ganada → muelle en Miami → en tránsito → aduana RD → entregada.",
    image: {
      src: "/marketing/puerto-atardecer-seguimiento.jpg",
      alt: "Puerto con logística marítima de vehículos en tránsito hacia República Dominicana",
    },
  },
  {
    title: "Puja asistida con tope acordado",
    text: "El día de la subasta se puja hasta el monto que él fije, con confirmación por WhatsApp antes de pasar el tope.",
    image: {
      src: "/marketing/puja-en-linea-laptop.jpg",
      alt: "Compra en línea de un vehículo en subasta con tarjeta, fotografía ilustrativa de la puja asistida",
    },
  },
  {
    title: "Venta final con financiamiento",
    text: "Al vender su unidad, Valcron le gestiona el financiamiento del cliente final con las financieras afiliadas.",
    image: {
      src: "/marketing/entrega-pareja-showroom.jpg",
      alt: "Pareja recibiendo las llaves de su vehículo en un showroom, fotografía ilustrativa de la venta final",
    },
  },
  {
    title: "Seguro para su cliente",
    text: "Ley, Full y Propiedad con Atlántica Seguros al momento de la entrega. Valcron es agente autorizado.",
    image: {
      src: "/marketing/showroom-tucson-moderno.jpg",
      alt: "SUV listo para entregar a su cliente con seguro contratado",
    },
  },
  {
    title: "Material listo para sus redes",
    text: "Las fotos y la ficha del vehículo para anunciarlo desde que gana la subasta.",
    image: {
      src: "/marketing/grabando-contenido-auto.jpg",
      alt: "Grabación con celular del contenido de un vehículo listo para anunciar en redes",
    },
  },
  {
    title: "Condiciones por volumen",
    text: "El dealer que mueva varias unidades al mes negocia su condición directo por WhatsApp.",
    image: {
      src: "/marketing/patio-dealer-volumen.jpg",
      alt: "Patio con varias unidades de vehículos de un dealer",
    },
  },
] as const;

export default async function DealersPage() {
  // Conversión 2026-12-22: /dealers recibía cientos de visitas sin mostrar
  // un solo vehículo. Ahora abre con unidades reales del catálogo de
  // /subastas (las primeras 8 publicadas, misma tarjeta y misma fuente).
  const inventory = await loadAuctionCatalogVehicles({ limit: 8 });
  const vehicles = inventory.data;
  return (
    <main>
      <PageHero
        kicker="Para dealers"
        title="Importa para tu dealer"
        subtitle="Compra en las subastas de EE. UU. al precio de subasta y quédate con el margen que hoy se lleva el importador. Valcron gestiona todo el proceso; el vehículo y el margen son tuyos."
        image={PAGE_HERO_IMAGES.importacion}
        imageAlt={PAGE_HERO_ALTS.importacion}
        cta={
          <a
            href={whatsappHref("Quiero importar para mi dealer")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#128c4b] px-6 text-sm font-bold text-white transition hover:bg-[#0e703c]"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            Cotizar por WhatsApp
          </a>
        }
      />

      {vehicles.length ? (
        <Section className="section-light bg-[#f7f8fa]" tight>
          <PageContainer>
            <SectionHeader
              kicker="Subastas de hoy"
              title="Vehículos que puedes importar ahora"
              subtitle="Unidades reales publicadas en subasta, con su total puesto en RD. Estas mismas unidades puede venderlas tu dealer."
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {vehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} tone="light" compact />
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link
                href="/subastas"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#08090b] px-8 text-sm font-semibold text-white transition hover:bg-[#191919]"
              >
                Ver subastas
              </Link>
            </div>
          </PageContainer>
        </Section>
      ) : null}

      {/* Simplificación 2026-12-21: la acción principal de la página es el
          WhatsApp del hero; todas las secciones largas viven en un acordeón
          colapsado al final, sin competir con ella. */}
      <Section className="section-light bg-white">
        <PageContainer>
          <SectionHeader
            kicker="Más información"
            title="El detalle del programa, en un solo lugar"
            subtitle="Gestión única de US$1,000 por toda la gestión. Abre cada tema cuando lo quieras leer."
          />
          <div className="mt-8">
            <InfoAccordion
              items={[
                {
                  title: "¿Por qué los dealers importan con Valcron?",
                  content: (
                    <>
                      <p className="max-w-3xl text-sm leading-relaxed text-[#3a3d42]">
                        En el modelo tradicional, el importador compra barato en subasta y te
                        revende con su margen encima. Con Valcron compras tú en la subasta: pagas
                        el vehículo y los costos reales, más una gestión única de US$1,000. La
                        diferencia entre tu costo puesto en RD y tu precio de venta es tu ganancia
                        completa.
                      </p>
                      <div className="mt-6 grid gap-4 md:grid-cols-3">
                        <div className="rounded-2xl border border-[#e4e6ea] bg-[#f8f9fa] p-5">
                          <h3 className="font-display text-lg font-bold text-[#08090b]">Precio de subasta real</h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#3a3d42]">
                            Compras en Copart e IAAI con la liquidación oficial de la plataforma como respaldo. Sin precios inflados de reventa.
                          </p>
                        </div>
                        <div className="rounded-2xl border border-[#e4e6ea] bg-[#f8f9fa] p-5">
                          <h3 className="font-display text-lg font-bold text-[#08090b]">Gestión única de US$1,000</h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#3a3d42]">
                            Sabes cuánto cuesta la gestión antes de pujar: US$1,000 por toda la gestión, para cualquier vehículo. Sin sorpresas posteriores.
                          </p>
                        </div>
                        <div className="rounded-2xl border border-[#e4e6ea] bg-[#f8f9fa] p-5">
                          <h3 className="font-display text-lg font-bold text-[#08090b]">Expediente completo</h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#3a3d42]">
                            Título, liquidación de subasta, Bill of Lading y documentos de aduana: la unidad llega lista para vender sin fricción.
                          </p>
                        </div>
                      </div>
                    </>
                  ),
                },
                {
                  title: "¿Cómo funciona para dealers?",
                  content: (
                    <ol className="grid gap-3">
                      {STEPS.map((step, index) => (
                        <li
                          key={step.title}
                          className="flex gap-4 rounded-2xl border border-[#e4e6ea] bg-white p-5"
                        >
                          <span className="font-display text-2xl font-bold text-[#ec752f]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <h3 className="font-display text-lg font-bold text-[#08090b]">{step.title}</h3>
                            <p className="mt-1 text-sm leading-relaxed text-[#3a3d42]">{step.text}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  ),
                },
                {
                  title: "Programa para dealers: los beneficios",
                  content: (
                    <>
                      <p className="max-w-3xl text-sm leading-relaxed text-[#3a3d42]">
                        Aduana, título y placa salen a nombre de tu dealer: la unidad es tu
                        inventario desde que entra al país. Valcron solo gestiona la importación;
                        la propiedad y el margen son tuyos.
                      </p>
                      <div className="mt-6">
                        <VisualMedia
                          asset={{
                            src: "/marketing/puerto-contenedores-banner.jpg",
                            alt: "Contenedores de transporte marítimo con vehículos importados hacia República Dominicana",
                          }}
                          aspect="16/7"
                          sizes="(max-width: 768px) 92vw, 90vw"
                        />
                      </div>
                      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {DEALER_PROGRAM.map((benefit) => (
                          <article
                            key={benefit.title}
                            className="overflow-hidden border border-[#e4e6ea] bg-white"
                            style={{ borderRadius: "var(--radius-card)" }}
                          >
                            <VisualMedia
                              asset={benefit.image}
                              aspect="16/10"
                              sizes="(max-width: 768px) 92vw, (max-width: 1280px) 44vw, 420px"
                            />
                            <div className="p-4 sm:p-5">
                              <h3 className="font-display text-lg font-bold tracking-tight text-[#08090b]">
                                {benefit.title}
                              </h3>
                              <p className="mt-1.5 text-sm leading-relaxed text-[#676a70]">{benefit.text}</p>
                            </div>
                          </article>
                        ))}
                        <article
                          className="flex flex-col justify-center border border-[#ec752f]/40 bg-[#ec752f]/10 p-5 sm:p-6"
                          style={{ borderRadius: "var(--radius-card)" }}
                        >
                          <h3 className="font-display text-lg font-bold tracking-tight text-[#08090b]">
                            Todo el proceso, una sola gestión
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#3a3d42]">
                            De la puja en EE. UU. a la entrega en tu piso de ventas, con el expediente a nombre de
                            tu dealer en cada paso.
                          </p>
                        </article>
                      </div>

                      <div className="relative mt-8 overflow-hidden rounded-[2rem] border border-black/5 bg-[#f4f4f6] px-6 py-10 sm:px-10 md:grid md:grid-cols-[1.2fr_auto_1fr] md:items-center md:gap-10 lg:px-14 lg:py-12">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#482008]">
                            Programa para dealers
                          </p>
                          <h3 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-[#23150e] sm:text-4xl">
                            Importa a nombre
                            <br />
                            de tu dealer
                          </h3>
                          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#482008]">
                            Escríbenos por WhatsApp y armamos la primera unidad de tu dealer: lote, tope de puja
                            y costo total estimado antes de ofertar.
                          </p>
                        </div>
                        <div className="relative mt-7 flex flex-col items-center justify-center md:mt-0">
                          <Image
                            src="/branding/mascota-valcron.png"
                            alt="V-Max, el personaje de Valcron Motors Group"
                            width={1000}
                            height={1333}
                            className="relative h-auto w-44 sm:w-52"
                          />
                          <p className="mt-3 font-display text-2xl font-bold tracking-tight text-[#23150e]">
                            V-Max
                          </p>
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#482008]">
                            Tu guía de importación en Valcron
                          </p>
                        </div>
                        <div className="mt-7 flex flex-col items-start gap-3 md:mt-0 md:items-end">
                          <a
                            href={whatsappHref("Quiero información del programa para dealers")}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-whatsapp"
                          >
                            <WhatsAppIcon className="h-4 w-4" />
                            Cotizar por WhatsApp
                          </a>
                          <p className="text-xs text-[#482008]">WhatsApp {SITE.whatsappDisplay}</p>
                        </div>
                      </div>
                    </>
                  ),
                },
                {
                  title: "¿Qué incluye la gestión de importación?",
                  content: (
                    <>
                      <p className="max-w-3xl text-sm leading-relaxed text-[#3a3d42]">
                        Una sola tarifa por unidad, sin importar el valor del vehículo. No incluye
                        el costo del vehículo, los fees de subasta, el transporte ni los impuestos:
                        esos se pagan por lo que realmente cuestan, con sus documentos.
                      </p>
                      <div className="mt-6 rounded-2xl border border-[#e4e6ea] bg-[#f8f9fa] p-6 text-center sm:p-8">
                        <p className="font-display text-4xl font-bold text-[#08090b]">US$1,000</p>
                        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#3a3d42]">
                          Por toda la gestión de importación de cada unidad, para cualquier
                          vehículo y cualquier valor. Sin tramos y sin sorpresas.
                        </p>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-[#676a70]">
                        Usa la{" "}
                        <Link href="/calculadoras/importacion" className="font-semibold text-[#a54d1c] underline underline-offset-4">
                          calculadora de importación
                        </Link>{" "}
                        para estimar el costo total de una unidad antes de escribirnos.
                      </p>
                    </>
                  ),
                },
                {
                  title: "Así pagas tu importación, por etapas",
                  content: (
                    <>
                      <p className="text-sm leading-relaxed text-[#676a70]">
                        Sin pagos a ciegas: cada etapa se paga cuando toca y cubre exactamente lo que dice.
                      </p>
                      <div className="mt-5 max-w-3xl">
                        <PaymentStages variant="full" />
                      </div>
                    </>
                  ),
                },
                {
                  title: "Respaldo formal",
                  content: (
                    <>
                      <ul className="grid gap-3 text-sm leading-relaxed text-[#3a3d42] sm:grid-cols-3">
                        <li>
                          <strong className="font-semibold text-[#08090b]">Licencia DGII vigente</strong>
                          <br />
                          Licencia de Distribuidor Importador de la DGII vigente.
                        </li>
                        <li>
                          <strong className="font-semibold text-[#08090b]">Miembro de ADECI</strong>
                          <br />
                          Asociación de Dealers del Cibao y el país (ADECI).
                        </li>
                        <li>
                          <strong className="font-semibold text-[#08090b]">Empresa registrada</strong>
                          <br />
                          {SITE.legalName} · Santo Domingo Este.
                        </li>
                      </ul>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <a
                          href={whatsappHref("Quiero importar para mi dealer")}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-whatsapp"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          Cotizar por WhatsApp
                        </a>
                        <Link href="/subastas" className="btn-secondary">
                          Ver subastas de hoy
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
