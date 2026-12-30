import Link from "next/link";
import { BusinessLocation } from "@/components/public/BusinessLocation";
import { PageContainer, Section, SectionHeader } from "@/components/public/layout";
import { PageHero } from "@/components/public/PageHero";
import { VisualMedia } from "@/components/public/VisualStory";
import { EDITORIAL } from "@/lib/editorial-media";
import { SITE } from "@/lib/site";
import { publicPageMetadata } from "@/lib/seo";

export const metadata = publicPageMetadata({
  title: "Nosotros | Dealer importador en Santo Domingo Este",
  description:
    "Valcron Motors Group SRL: dealer importador en Santo Domingo Este con Licencia de Distribuidor Importador DGII vigente. Importación por encargo como servicio e inventario local.",
  path: "/nosotros",
});

const POINTS = [
  "Inventario local y búsqueda cuando no hay stock.",
  "Copart e IAA como fuentes de mercado — no socios.",
  "Proceso claro hasta el cierre, sin promesas vacías.",
];

export default function NosotrosPage() {
  return (
    <main>
      <PageHero
        kicker="Nosotros"
        title="Dealer directo en Santo Domingo Este"
        subtitle={`${SITE.shortName}: unidades reales, opciones de pago y búsqueda cuando hace falta.`}
      />

      <Section className="section-light bg-white" tight>
        <PageContainer>
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10">
            <VisualMedia
              asset={{
                src: EDITORIAL.citySuv.src,
                alt: EDITORIAL.citySuv.alt,
                caption: "Fotografía editorial · no representa instalaciones de Valcron",
              }}
              aspect="2/1"
              sizes="(max-width: 1024px) 92vw, 48vw"
            />
            <div>
              <SectionHeader kicker="Quiénes somos" title="Atención personalizada, proceso serio." />
              <ul
                className="mt-6 grid gap-3 border border-[#e4e6ea] bg-[#f7f8fa] p-5"
                style={{ borderRadius: "var(--radius-card)" }}
              >
                {POINTS.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-[#676a70]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2b6cff]" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/vehiculos" className="btn-primary">
                  Ver vehículos
                </Link>
                <Link href="/solicitar-vehiculo" className="btn-secondary">
                  Solicitar vehículo
                </Link>
              </div>
            </div>
          </div>
        </PageContainer>
      </Section>

      <Section className="section-light bg-[#f7f8fa]" tight>
        <PageContainer>
          <SectionHeader
            kicker="La empresa"
            title="Un dealer importador, con papeles en regla"
          />
          <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-10">
            <div className="space-y-4 text-[length:var(--text-body-lg)] leading-relaxed text-[#3c3f45]">
              <p>
                <strong className="text-[#08090b]">Valcron Motors Group SRL</strong> es un
                dealer de vehículos establecido en Santo Domingo Este, República
                Dominicana. Operamos con{" "}
                <strong className="text-[#08090b]">
                  Licencia de Distribuidor Importador otorgada por la DGII, vigente
                </strong>
                , lo que nos habilita para importar vehículos y gestionarlos dentro del
                marco formal: registro de vehículos, despacho y primera placa a nombre del
                comprador al momento de la venta.
              </p>
              <p>
                Nuestro trabajo diario combina dos frentes: un{" "}
                <strong className="text-[#08090b]">inventario local</strong> de vehículos
                ya en el país, listos para ver y probar, y la{" "}
                <strong className="text-[#08090b]">importación por encargo</strong> desde
                Estados Unidos para quien quiere elegir una unidad
                específica. En ambos casos la regla es la misma: datos verificados contra
                el documento oficial, costos explicados partida por partida y nada dado
                por publicado sin verificarlo antes.
              </p>
            </div>
            <div className="space-y-4 text-[length:var(--text-body-lg)] leading-relaxed text-[#3c3f45]">
              <p>
                La importación por encargo la trabajamos como lo que es: un{" "}
                <strong className="text-[#08090b]">servicio de gestión</strong>. El
                cliente es el dueño del vehículo desde la compra en EE. UU. y paga los
                costos reales de su unidad —compra, fees, transporte, flete e impuestos—
                con sus documentos. Valcron cobra una gestión única de US$1,000 por
                toda la gestión, para cualquier vehículo, más el servicio de dealer
                en República Dominicana. Sin costos escondidos dentro del precio del carro y sin
                presentar plataformas como Copart o IAAI como socios: son las fuentes
                donde se compra, y lo decimos así.
              </p>
              <p>
                Nos especializamos en SUV y pickup de años recientes, que es lo que el
                mercado dominicano busca, y publicamos contenido propio para que el
                cliente entienda antes de decidir: cómo funciona el encargo, cómo se lee
                una ficha de vehículo y cómo se aplica la Ley 103-13 a los híbridos.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/guias/importacion-por-encargo" className="btn-secondary">
                  Cómo funciona el encargo
                </Link>
                <Link href="/guias" className="btn-secondary">
                  Ver todas las guías
                </Link>
                <Link href="/preguntas-frecuentes" className="btn-secondary">
                  Preguntas frecuentes
                </Link>
              </div>
            </div>
          </div>
        </PageContainer>
      </Section>

      <Section className="section-light bg-white" tight>
        <PageContainer>
          <SectionHeader
            kicker="Cómo trabajamos"
            title="Así trabajamos cada importación"
          />
          <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-10">
            <div className="space-y-4 text-[length:var(--text-body-lg)] leading-relaxed text-[#3c3f45]">
              <p>
                Cada vehículo que publicamos pasa primero por una evaluación
                individual: revisamos la galería completa del lote, el tipo de
                título y el tipo de golpe, y descartamos daño severo, inundación,
                fuego y daño estructural. Si la unidad no deja un beneficio real
                para el cliente frente al mercado dominicano, no se publica.
              </p>
              <p>
                Cuando un cliente encarga una importación, los costos se presentan
                por partida —compra, cargos de subasta, grúa, flete, impuestos y
                placa— y los pagos se hacen por etapas, contra el avance del
                proceso. El vehículo viaja y se registra con documentos a nombre
                del comprador, y nuestro equipo da seguimiento hasta la entrega
                en República Dominicana.
              </p>
            </div>
            <div className="space-y-4 text-[length:var(--text-body-lg)] leading-relaxed text-[#3c3f45]">
              <p>
                Publicamos guías propias para que decidas con información, no con
                presión: cómo funciona el encargo, cómo se lee una ficha de
                subasta, qué pasa después de ganar la puja y cómo se calculan los
                impuestos y la primera placa. Puedes leerlas en la sección de{" "}
                <Link href="/guias" className="font-semibold text-[#08090b] underline underline-offset-4">
                  guías de importación
                </Link>{" "}
                y resolver dudas frecuentes en{" "}
                <Link href="/preguntas-frecuentes" className="font-semibold text-[#08090b] underline underline-offset-4">
                  preguntas frecuentes
                </Link>
                .
              </p>
              <p>
                Visítanos en Av. Principal No. 20, Santo Domingo Este, de{" "}
                <strong className="text-[#08090b]">
                  lunes a viernes de 10:00 AM a 8:00 PM y sábados de 10:00 AM a
                  3:00 PM
                </strong>
                , o escríbenos por WhatsApp al {SITE.whatsappDisplay}.
              </p>
            </div>
          </div>
        </PageContainer>
      </Section>

      <BusinessLocation variant="full" heading="Nuestra ubicación" />
    </main>
  );
}
