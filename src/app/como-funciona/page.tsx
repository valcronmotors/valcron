import Link from "next/link";
import { PageContainer, Section, SectionHeader } from "@/components/public/layout";
import { PageHero } from "@/components/public/PageHero";
import { NumberedSteps } from "@/components/public/NumberedSteps";
import { PaymentStages } from "@/components/public/PaymentStages";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { publicPageMetadata } from "@/lib/seo";
import { SITE, whatsappHref } from "@/lib/site";

export const metadata = publicPageMetadata({
  title: "Cómo funciona importar tu vehículo con Valcron Motors",
  description:
    "El proceso completo en 8 pasos: eliges tu vehículo a precio fijo Buy It Now, ves el costo total puesto en RD, apartas por WhatsApp y lo recibes con placa en 30 a 45 días.",
  path: "/como-funciona",
});

const PROCESS_STEPS = [
  {
    step: "1",
    title: "Eliges tu vehículo",
    copy: "Explora los vehículos publicados en EE. UU. a precio fijo Buy It Now. Sin pujas: el precio que ves es el precio de compra.",
  },
  {
    step: "2",
    title: "Ves el desglose completo",
    copy: "Cada ficha trae el costo total puesto en RD: vehículo, reparación estimada, grúa, flete, impuestos y placa. También el valor de mercado y tu beneficio estimado.",
  },
  {
    step: "3",
    title: "Cotizas y apartas por WhatsApp",
    copy: "Confirmas tu vehículo por WhatsApp al (829) 321-1271 y lo apartas. Sin tu aprobación del monto, no se compra nada.",
  },
  {
    step: "4",
    title: "Pagas por etapas",
    copy: "Nada de un solo pago gigante: pagas por etapas, cada una cuando toca, con su respaldo. Abajo ves el detalle de las 3 etapas.",
  },
  {
    step: "5",
    title: "Compramos tu vehículo en EE. UU.",
    copy: "Compramos la unidad a precio Buy It Now en la plataforma y recibes la liquidación oficial de la compra como respaldo.",
  },
  {
    step: "6",
    title: "Grúa al puerto",
    copy: "Coordinamos la grúa y el traslado dentro de EE. UU. hasta el puerto de salida.",
  },
  {
    step: "7",
    title: "Flete marítimo: 30 a 45 días",
    copy: "Tu vehículo viaja en barco a República Dominicana. El flete marítimo es fijo: US$975. Tiempo total de llegada: 30 a 45 días.",
  },
  {
    step: "8",
    title: "Aduana, placa y entrega",
    copy: "Al llegar, se liquidan los impuestos en aduana (DGA), se gestiona la primera placa y te entregamos tu vehículo en República Dominicana.",
  },
] as const;

const FAQS = [
  {
    q: "¿Qué significan los títulos Clean, Salvage y Rebuilt?",
    a: "Clean (limpio): el vehículo no tiene historial de pérdida total. Salvage: una aseguradora lo declaró pérdida total, normalmente por un golpe; se importa, se repara y se inspecciona. Rebuilt: ya pasó ese proceso en EE. UU. y su título ya fue convertido. En Valcron solo publicamos golpes leves, con la reparación estimada incluida en el desglose.",
  },
  {
    q: "¿Cuánto cuesta el cambio de título?",
    a: "El cambio de título de Salvage a Rebuilt cuesta US$450 fijos y se cobra SOLO en los vehículos Salvage. Si el título es Clean o Rebuilt, esa línea va en US$0 en tu desglose.",
  },
  {
    q: "¿Tengo que pagar el impuesto de la placa de una vez?",
    a: "No. Para el impuesto de la placa definitiva te damos un plazo de hasta 3 meses para pagarlo, como dice cada cotización.",
  },
  {
    q: "¿Puedo financiar la compra?",
    a: "Sí: te hacemos la gestión de venta con financiamiento. Escríbenos por WhatsApp y te orientamos con las opciones según tu caso.",
  },
  {
    q: "¿Qué pasa si el vehículo se vende antes de que yo lo aparte?",
    a: "Cada ficha muestra hasta cuándo está disponible («Disponible hasta…»). Si la unidad se vende antes de tu apartado, te ayudamos a elegir otra parecida con el mismo formato de desglose y beneficio.",
  },
  {
    q: "¿Cuánto tarda en llegar mi vehículo?",
    a: "De 30 a 45 días desde la compra en EE. UU.: grúa al puerto, flete marítimo fijo de US$975, aduana y placa en RD.",
  },
] as const;

function WhatsAppCta({ label }: { label: string }) {
  return (
    <a
      href={whatsappHref(
        "Hola Valcron, quiero importar un vehículo. ¿Me explican el proceso?",
      )}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 bg-[#22c064] px-6 py-3.5 text-base font-semibold text-white shadow-[0_14px_30px_rgba(34,192,100,0.28)] transition hover:bg-[#1da955]"
      style={{ borderRadius: "var(--radius-control)" }}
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
        title="Importar tu vehículo, paso a paso y sin sorpresas"
        subtitle={`Somos vendedores que importamos: precio fijo Buy It Now, costo total puesto en RD desde la ficha y cierre por WhatsApp. Así trabaja ${SITE.shortName}.`}
        cta={<WhatsAppCta label="Empezar por WhatsApp" />}
      />

      <Section className="section-light bg-[#f7f8fa]" tight>
        <PageContainer>
          <SectionHeader
            kicker="El proceso"
            title="8 pasos, en orden"
            subtitle="Del clic a la entrega: esto es exactamente lo que pasa con tu vehículo y tu dinero en cada etapa."
          />
          <NumberedSteps steps={PROCESS_STEPS} />
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/vehiculos"
              className="inline-flex items-center gap-2 bg-[#08090b] px-6 py-3.5 text-base font-semibold text-white transition hover:bg-[#1c1e22]"
              style={{ borderRadius: "var(--radius-control)" }}
            >
              Ver los vehículos disponibles
            </Link>
            <WhatsAppCta label="Cotizar el mío por WhatsApp" />
          </div>
        </PageContainer>
      </Section>

      <PaymentStages withImages />

      <Section className="section-light bg-[#f7f8fa]" tight>
        <PageContainer>
          <SectionHeader
            kicker="Preguntas frecuentes"
            title="Lo que todos preguntan antes de importar"
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {FAQS.map((item) => (
              <article
                key={item.q}
                className="border border-[#e4e6ea] bg-white p-6 md:p-7"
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
          <div className="mt-10 border border-[#e4e6ea] bg-white p-6 text-center md:p-8" style={{ borderRadius: "var(--radius-card)" }}>
            <h3 className="font-display text-xl font-semibold tracking-tight text-[#08090b] md:text-2xl">
              ¿Listo para elegir el tuyo?
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-base leading-relaxed text-[#676a70]">
              Revisa los vehículos con su costo total puesto en RD o escríbenos
              y te ayudamos a elegir.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/vehiculos"
                className="inline-flex items-center gap-2 bg-[#08090b] px-6 py-3.5 text-base font-semibold text-white transition hover:bg-[#1c1e22]"
                style={{ borderRadius: "var(--radius-control)" }}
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
