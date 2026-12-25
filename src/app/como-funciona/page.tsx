import Link from "next/link";
import { PageContainer, Section, SectionHeader } from "@/components/public/layout";
import { PageHero } from "@/components/public/PageHero";
import { NumberedSteps } from "@/components/public/NumberedSteps";
import { TrustStrip } from "@/components/public/TrustStrip";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { PAGE_HERO_ALTS, PAGE_HERO_IMAGES } from "@/lib/hero-media";
import { publicPageMetadata } from "@/lib/seo";
import { SITE, whatsappHref } from "@/lib/site";

export const metadata = publicPageMetadata({
  title: "Cómo trabaja Valcron: así compramos y evaluamos nuestro inventario",
  description:
    "Valcron compra para su propio inventario: seleccionamos en EE. UU., evaluamos cada vehículo uno por uno y lo vendemos en Santo Domingo Este con financiamiento. Así llega un vehículo a Valcron.",
  path: "/como-funciona",
  image: {
    url: PAGE_HERO_IMAGES.inventario,
    alt: PAGE_HERO_ALTS.inventario,
  },
});

const PROCESS_STEPS = [
  {
    step: "1",
    title: "Seleccionamos en EE. UU.",
    copy: "Elegimos los modelos que conocemos y que el mercado de RD busca, revisando historial, título y la galería completa de fotos de cada unidad.",
  },
  {
    step: "2",
    title: "Evaluación Valcron, uno por uno",
    copy: "Solo pasan vehículos con daño leve confirmado. Descartamos daño estructural, techo aplastado, inundación, fuego y títulos problemáticos.",
  },
  {
    step: "3",
    title: "Compramos a nombre de Valcron",
    copy: "La unidad se compra como inventario propio del dealer, con su liquidación oficial de compra como respaldo.",
  },
  {
    step: "4",
    title: "Grúa y flete: 30 a 45 días",
    copy: "Coordinamos la grúa dentro de EE. UU. hasta el puerto y el flete marítimo fijo de US$975 hasta República Dominicana.",
  },
  {
    step: "5",
    title: "Aduana, impuestos y primera placa",
    copy: "Al llegar, Valcron liquida los impuestos ante la DGA y gestiona la primera placa de cada unidad de su inventario.",
  },
  {
    step: "6",
    title: "Venta en el dealer",
    copy: "El vehículo sale a la venta en Santo Domingo Este con su precio claro y la gestión de financiamiento disponible.",
  },
] as const;

const BUY_STEPS = [
  {
    step: "1",
    title: "Eliges del inventario",
    copy: "De lo disponible ahora o de lo próximo en llegar a Valcron: cada ficha muestra el vehículo evaluado y su precio.",
  },
  {
    step: "2",
    title: "Lo apartas por WhatsApp",
    copy: `Confirmas tu unidad por WhatsApp al ${SITE.whatsappDisplay}. Si es una unidad en camino, la apartas antes de que llegue.`,
  },
  {
    step: "3",
    title: "Financiamiento, si lo necesitas",
    copy: "Te hacemos la gestión de venta con financiamiento con bancos y financieras locales, según tu caso.",
  },
  {
    step: "4",
    title: "Entrega en Santo Domingo Este",
    copy: "Recibes tu vehículo en el dealer, con su documentación en regla.",
  },
] as const;

const FAQS = [
  {
    q: "¿Valcron importa vehículos para clientes?",
    a: "No. Importamos para nuestro propio inventario y vendemos las unidades en el dealer. La única gestión para terceros es para dealers, que importan a su propio nombre con nuestro programa Para dealers.",
  },
  {
    q: "¿Qué significa «Próximos en llegar a Valcron»?",
    a: "Son unidades que Valcron ya compró en EE. UU. para su inventario y vienen en tránsito. Puedes apartarlas por WhatsApp antes de que lleguen al dealer.",
  },
  {
    q: "¿Cómo evalúan los vehículos?",
    a: "Uno por uno: galería completa de fotos, tipo de daño (solo leve), título, grúa real del patio, impuestos con la tabla oficial y precio comparado contra el mercado en RD. Si una unidad no cumple, no entra al inventario.",
  },
  {
    q: "¿Puedo financiar la compra?",
    a: "Sí: te hacemos la gestión de venta con financiamiento. Escríbenos por WhatsApp y te orientamos con las opciones según tu caso.",
  },
  {
    q: "¿Cuánto tarda en llegar una unidad en camino?",
    a: "De 30 a 45 días desde la compra en EE. UU.: grúa al puerto, flete marítimo, aduana y placa en RD.",
  },
] as const;

function WhatsAppCta({ label }: { label: string }) {
  return (
    <a
      href={whatsappHref(
        "Hola Valcron, quiero información sobre los vehículos en venta.",
      )}
      target="_blank"
      rel="noreferrer"
      className="btn-whatsapp"
    >
      <WhatsAppIcon className="h-5 w-5" />
      {label}
    </a>
  );
}

export default function ComoFuncionaPage() {
  return (
    <main>
      <PageHero
        kicker="Cómo funciona"
        title="Así llega un vehículo a nuestro inventario"
        subtitle={`${SITE.shortName} compra para su propio inventario: seleccionamos en EE. UU., evaluamos unidad por unidad y vendemos en Santo Domingo Este.`}
        cta={<WhatsAppCta label="Preguntar por WhatsApp" />}
      />
      <TrustStrip />

      <Section className="section-light bg-[#f7f8fa]" tight>
        <PageContainer>
          <SectionHeader
            kicker="El proceso"
            title="6 pasos, en orden"
            subtitle="Del lote en EE. UU. a la venta en el dealer: esto es lo que pasa con cada vehículo de nuestro inventario."
          />
          <NumberedSteps steps={PROCESS_STEPS} />
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/vehiculos"
              className="btn-primary"
            >
              Ver los vehículos
            </Link>
            <WhatsAppCta label="Preguntar por WhatsApp" />
          </div>
        </PageContainer>
      </Section>

      <Section className="section-light bg-white" tight>
        <PageContainer>
          <SectionHeader
            kicker="Comprar con Valcron"
            title="Comprar del inventario, en 4 pasos"
            subtitle="Sin vueltas: eliges, apartas, financias si lo necesitas y recibes en el dealer."
          />
          <NumberedSteps steps={BUY_STEPS} />
        </PageContainer>
      </Section>

      <Section className="section-light bg-[#f7f8fa]" tight>
        <PageContainer>
          <SectionHeader
            kicker="Preguntas frecuentes"
            title="Lo que todos preguntan"
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {FAQS.map((item) => (
              <article
                key={item.q}
                className="border border-[#e4e6ea] bg-white p-6 shadow-[0_10px_30px_-18px_rgba(10,42,94,0.25)] md:p-7"
                style={{ borderRadius: "var(--radius-card)" }}
              >
                <h3 className="font-display text-lg font-semibold tracking-tight text-[#08090b]">
                  {item.q}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#676a70]">
                  {item.a}
                </p>
              </article>
            ))}
          </div>
          <div
            className="relative mt-10 overflow-hidden p-6 text-center text-white md:p-10"
            style={{
              borderRadius: "var(--radius-card)",
              backgroundColor: "#0a2a5e",
              backgroundImage:
                "radial-gradient(36rem 18rem at 88% -20%, rgba(232,93,4,0.30), transparent 60%)",
            }}
          >
            <h3 className="font-display text-xl font-semibold tracking-tight text-white md:text-2xl">
              ¿Buscas tu próximo vehículo?
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-base leading-relaxed text-white/80">
              Revisa lo disponible y lo próximo en llegar, o escríbenos y te
              confirmamos el inventario de hoy.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/vehiculos"
                className="inline-flex h-[3.25rem] items-center justify-center rounded-[0.75rem] bg-white px-7 text-[0.9375rem] font-bold text-[#08090b] transition hover:bg-[#ececec]"
              >
                Ver vehículos
              </Link>
              <WhatsAppCta label="Hablar por WhatsApp" />
            </div>
          </div>
        </PageContainer>
      </Section>
    </main>
  );
}
