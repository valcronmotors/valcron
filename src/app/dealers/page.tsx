import Link from "next/link";
import { PageContainer, Section, SectionHeader } from "@/components/public/layout";
import { PageHero } from "@/components/public/PageHero";
import { PaymentStages } from "@/components/public/PaymentStages";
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
