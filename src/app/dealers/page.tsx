import Image from "next/image";
import Link from "next/link";
import { PageContainer, Section, SectionHeader } from "@/components/public/layout";
import { PageHero } from "@/components/public/PageHero";
import { PaymentStages } from "@/components/public/PaymentStages";
import { VisualMedia } from "@/components/public/VisualStory";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { PAGE_HERO_ALTS, PAGE_HERO_IMAGES } from "@/lib/hero-media";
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

export default function DealersPage() {
  return (
    <main>
      <PageHero
        kicker="Para dealers"
        title="Importa para tu dealer"
        subtitle="Compra en las subastas de EE. UU. al precio de subasta y quédate con el margen que hoy se lleva el importador. Valcron gestiona todo el proceso; el vehículo y el margen son tuyos."
        image={PAGE_HERO_IMAGES.importacion}
        imageAlt={PAGE_HERO_ALTS.importacion}
      />

      <Section className="section-light bg-white">
        <PageContainer>
          <SectionHeader
            kicker="El ángulo de ganancias"
            title="El margen del importador, para tu dealer"
            subtitle="En el modelo tradicional, el importador compra barato en subasta y te revende con su margen encima. Con Valcron compras tú en la subasta: pagas el vehículo y los costos reales, más una gestión única de US$1,000. La diferencia entre tu costo puesto en RD y tu precio de venta es tu ganancia completa."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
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
        </PageContainer>
      </Section>

      <Section className="section-light bg-[#f7f8fa]">
        <PageContainer>
          <SectionHeader
            kicker="Proceso"
            title="Cómo funciona, paso a paso"
          />
          <ol className="mt-8 grid gap-3">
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
        </PageContainer>
      </Section>

      <Section className="bg-[#0b0d10]">
        <PageContainer>
          <SectionHeader
            tone="dark"
            kicker="Programa para dealers"
            title="Los vehículos llegan a RD a nombre de tu dealer"
            subtitle="Aduana, título y placa salen a nombre de tu dealer: la unidad es tu inventario desde que entra al país. Valcron solo gestiona la importación; la propiedad y el margen son tuyos."
          />
          <div className="mt-8">
            <VisualMedia
              asset={{
                src: "/marketing/puerto-contenedores-banner.jpg",
                alt: "Contenedores de transporte marítimo con vehículos importados hacia República Dominicana",
              }}
              aspect="16/7"
              sizes="(max-width: 768px) 92vw, 90vw"
            />
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {DEALER_PROGRAM.map((benefit) => (
              <article
                key={benefit.title}
                className="overflow-hidden border border-white/10 bg-white/[0.04]"
                style={{ borderRadius: "var(--radius-card)" }}
              >
                <VisualMedia
                  asset={benefit.image}
                  aspect="16/10"
                  sizes="(max-width: 768px) 92vw, (max-width: 1280px) 44vw, 420px"
                />
                <div className="p-4 sm:p-5">
                  <h3 className="font-display text-lg font-bold tracking-tight text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/70">{benefit.text}</p>
                </div>
              </article>
            ))}
            <article
              className="flex flex-col justify-center border border-[#ec752f]/40 bg-[#ec752f]/10 p-5 sm:p-6"
              style={{ borderRadius: "var(--radius-card)" }}
            >
              <h3 className="font-display text-lg font-bold tracking-tight text-white">
                Todo el proceso, una sola gestión
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                De la puja en EE. UU. a la entrega en tu piso de ventas, con el expediente a nombre de
                tu dealer en cada paso.
              </p>
            </article>
          </div>

          <div className="relative mt-10 overflow-hidden rounded-[2rem] border border-black/5 bg-[#f4f4f6] px-6 py-10 sm:px-10 md:grid md:grid-cols-[1.2fr_auto_1fr] md:items-center md:gap-10 lg:px-14 lg:py-12">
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
                Hablar del programa para dealers
              </a>
              <p className="text-xs text-[#482008]">WhatsApp {SITE.whatsappDisplay}</p>
            </div>
          </div>

          <div className="mt-10 grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div className="max-w-md">
              <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#ec752f]">
                Conoce al equipo
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
                Ismael te lo explica
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                Nuestro administrador se presenta y te cuenta cómo trabajamos con los dealers que
                importan con Valcron.
              </p>
            </div>
            <video
              className="mx-auto aspect-[9/16] max-h-[440px] w-auto max-w-full rounded-2xl border border-white/10 bg-black object-contain"
              src="/videos/ismael-presentacion.mp4"
              poster="/videos/ismael-presentacion.jpg"
              width={720}
              height={1280}
              controls
              preload="none"
              playsInline
            />
          </div>
        </PageContainer>
      </Section>

      <Section className="section-light bg-white">
        <PageContainer>
          <SectionHeader
            kicker="Gestión única"
            title="Cuánto cuesta la gestión de Valcron"
            subtitle="Una sola tarifa por unidad, sin importar el valor del vehículo. No incluye el costo del vehículo, los fees de subasta, el transporte ni los impuestos: esos se pagan por lo que realmente cuestan, con sus documentos."
          />
          <div className="mt-8 rounded-2xl border border-[#e4e6ea] bg-[#f8f9fa] p-6 text-center sm:p-8">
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
        </PageContainer>
      </Section>

      <Section className="section-light bg-[#f7f8fa]">
        <PageContainer>
          <SectionHeader
            kicker="Pagos por etapas"
            title="Así pagas tu importación, por etapas"
            subtitle="Sin pagos a ciegas: cada etapa se paga cuando toca y cubre exactamente lo que dice."
          />
          <div className="mt-8 max-w-3xl">
            <PaymentStages variant="full" />
          </div>
        </PageContainer>
      </Section>

      <Section className="section-light bg-white">
        <PageContainer>
          <div className="rounded-2xl border border-[#e4e6ea] bg-[#f8f9fa] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#08090b]">
              Respaldo formal
            </h2>
            <ul className="mt-4 grid gap-3 text-sm leading-relaxed text-[#3a3d42] sm:grid-cols-3">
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
                Quiero importar para mi dealer
              </a>
              <Link href="/subastas" className="btn-secondary">
                Ver subastas de hoy
              </Link>
            </div>
          </div>
        </PageContainer>
      </Section>
    </main>
  );
}
