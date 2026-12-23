import Link from "next/link";
import { PageContainer, Section, SectionHeader } from "@/components/public/layout";
import { PageHero } from "@/components/public/PageHero";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { PAGE_HERO_ALTS, PAGE_HERO_IMAGES } from "@/lib/hero-media";
import { publicPageMetadata } from "@/lib/seo";
import { SITE, whatsappHref } from "@/lib/site";

export const metadata = publicPageMetadata({
  title: "Importación desde China y Japón",
  description:
    "Valcron Motors también importa vehículos desde China y Japón: Honda Fit, Mazda Demio, Toyota Vitz y más. Cotiza tu caso por WhatsApp.",
  path: "/importacion-china-japon",
});

const MODELS = [
  "Honda Fit",
  "Mazda Demio",
  "Toyota Vitz",
  "Toyota Passo",
  "Nissan Note",
  "Suzuki Swift",
] as const;

const STEPS = [
  {
    title: "Nos dices el modelo",
    text: "Modelo, año (trabajamos unidades 2021–2024) y presupuesto. Revisamos disponibilidad real en origen antes de hablar de números.",
  },
  {
    title: "Confirmamos el caso",
    text: "Verificamos la unidad, su configuración (incluido el lado del volante) y los costos del caso concreto. Sin esa confirmación no se mueve dinero.",
  },
  {
    title: "Compra y embarque",
    text: "Con tu aprobación se compra la unidad y se embarca hacia República Dominicana, con su expediente de documentos.",
  },
  {
    title: "Aduana, placa y entrega",
    text: "Al llegar: despacho ante la DGA, impuestos, primera placa y entrega en Santo Domingo Este, igual que en nuestras importaciones desde EE. UU.",
  },
] as const;

export default function ImportacionChinaJaponPage() {
  return (
    <main>
      <PageHero
        kicker="Importación"
        title="Importación desde China y Japón"
        subtitle="Además de los vehículos de EE. UU., traemos por encargo los modelos compactos que más pide el mercado dominicano desde China y Japón."
        image={PAGE_HERO_IMAGES.importacion}
        imageAlt={PAGE_HERO_ALTS.importacion}
      />

      <Section className="section-light bg-white">
        <PageContainer>
          <SectionHeader
            kicker="Modelos frecuentes"
            title="Los que más nos piden"
            subtitle="Unidades 2021–2024. La disponibilidad cambia por origen y por semana: cada caso se confirma antes de cotizar en firme."
          />
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {MODELS.map((model) => (
              <li
                key={model}
                className="rounded-full border border-[#d8dbe0] bg-[#f8f9fa] px-4 py-2 text-sm font-semibold text-[#08090b]"
              >
                {model}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#3a3d42]">
            ¿Buscas otro modelo de esos mercados? Escríbenos el caso: revisamos
            disponibilidad, configuración y costos reales antes de darte una
            cotización. No publicamos precios ni plazos genéricos para esta
            ruta porque dependen de la unidad y del origen.
          </p>
        </PageContainer>
      </Section>

      <Section className="section-light bg-[#f7f8fa]">
        <PageContainer>
          <SectionHeader kicker="Proceso" title="Cómo funciona, paso a paso" />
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
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappHref(
                "Hola, quiero cotizar un vehículo importado desde China o Japón.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Cotizar por WhatsApp
            </a>
            <Link href="/importacion" className="btn-secondary">
              Ver importación desde EE. UU.
            </Link>
          </div>
          <p className="mt-5 text-sm text-[#676a70]">
            {SITE.brand} · WhatsApp {SITE.whatsappDisplay}
          </p>
        </PageContainer>
      </Section>
    </main>
  );
}
