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
    "Valcron Motors Group SRL: dealer importador en Santo Domingo Este con Licencia de Distribuidor Importador DGII vigente hasta 2031. Importación por encargo como servicio e inventario local.",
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
                <Link href="/inventario" className="btn-primary">
                  Ver inventario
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
                Dominicana, registrado con el RNC 133628988. Operamos con{" "}
                <strong className="text-[#08090b]">
                  Licencia de Distribuidor Importador otorgada por la DGII, vigente hasta
                  2031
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
                las subastas de Estados Unidos para quien quiere elegir una unidad
                específica. En ambos casos la regla es la misma: datos verificados contra
                el documento oficial, costos explicados partida por partida y nada dado
                por publicado sin verificarlo antes.
              </p>
            </div>
            <div className="space-y-4 text-[length:var(--text-body-lg)] leading-relaxed text-[#3c3f45]">
              <p>
                La importación por encargo la trabajamos como lo que es: un{" "}
                <strong className="text-[#08090b]">servicio de gestión</strong>. El
                cliente es el dueño del vehículo desde la compra en subasta y paga los
                costos reales de su unidad —compra, fees, transporte, flete e impuestos—
                con sus documentos. Valcron cobra la gestión por tramos según el valor
                del vehículo puesto en el país, más el servicio de dealer en República
                Dominicana. Sin costos escondidos dentro del precio del carro y sin
                presentar plataformas como Copart o IAAI como socios: son las fuentes
                donde se compra, y lo decimos así.
              </p>
              <p>
                Nos especializamos en SUV y pickup de años recientes, que es lo que el
                mercado dominicano busca, y publicamos contenido propio para que el
                cliente entienda antes de decidir: cómo funciona el encargo, cómo se lee
                una ficha de subasta y cómo se aplica la Ley 103-13 a los híbridos.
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

      <BusinessLocation variant="full" heading="Nuestra ubicación" />
    </main>
  );
}
