import Link from "next/link";
import { FaqAccordion } from "@/components/public/FaqAccordion";
import { PageContainer, Section } from "@/components/public/layout";
import { SITE } from "@/lib/site";
import { publicPageMetadata } from "@/lib/seo";

export const metadata = publicPageMetadata({
  title: "Preguntas frecuentes",
  description: `Preguntas frecuentes de ${SITE.shortName} sobre inventario, importación y financiamiento en República Dominicana.`,
  path: "/preguntas-frecuentes",
});

export default function FaqPage() {
  return (
    <main className="section-light bg-[#f7f8fa]">
      <Section tight>
        <PageContainer>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-16">
            <div>
              <h1 className="display-lg text-[#08090b]">
                Preguntas
                <span className="block">frecuentes</span>
              </h1>
              <p className="mt-3 max-w-sm text-[length:var(--text-body-lg)] text-[#676a70]">
                ¿Todavía tienes dudas?
              </p>
              <Link href="/solicitar-vehiculo" className="btn-secondary mt-6">
                Solicitar vehículo
              </Link>
            </div>
            <div>
              <FaqAccordion tone="light" />
            </div>
          </div>
        </PageContainer>
      </Section>

      {/* Sección editorial en HTML estático (2026-12-30): respuestas completas
          y rastreables sobre el proceso de importación, más allá del acordeón. */}
      <Section tight className="section-light bg-white">
        <PageContainer>
          <div className="max-w-3xl">
            <h2 className="display-md text-[#08090b]">
              Guía rápida: importar un vehículo de EE. UU. a República Dominicana
            </h2>
            <p className="mt-4 text-[length:var(--text-body-lg)] leading-relaxed text-[#3c3f45]">
              Estas son las respuestas completas a lo que más nos preguntan antes de
              importar. Si tu caso no está aquí, escríbenos por WhatsApp al{" "}
              {SITE.whatsappDisplay} o visita nuestro dealer en {SITE.address.full},
              de lunes a viernes de 10:00 AM a 8:00 PM y sábados de 10:00 AM a
              3:00 PM.
            </p>

            <h3 className="mt-10 text-xl font-bold text-[#08090b]">
              ¿Cómo funciona la importación por encargo, paso a paso?
            </h3>
            <p className="mt-3 leading-relaxed text-[#3c3f45]">
              Tú eliges el vehículo y Valcron lo compra por ti en una subasta de
              Estados Unidos (Copart o IAAI): eres el dueño desde la compra.
              Después gestionamos la liberación y la grúa interna hasta el puerto,
              el flete marítimo con su Bill of Lading, el despacho ante la Dirección
              General de Aduanas (DGA) y la primera placa ante la DGII. Al final
              recibes tu vehículo en República Dominicana, con sus documentos. El
              proceso completo está explicado en nuestra{" "}
              <Link href="/guias/importacion-por-encargo" className="font-semibold underline underline-offset-4">
                guía de importación por encargo
              </Link>
              .
            </p>

            <h3 className="mt-10 text-xl font-bold text-[#08090b]">
              ¿La puja que veo en la ficha es el precio final del vehículo?
            </h3>
            <p className="mt-3 leading-relaxed text-[#3c3f45]">
              No. La puja es solo el precio de compra en la subasta en ese momento.
              El costo total puesto en RD suma, además, los cargos de la subasta, el
              transporte interno en EE. UU., el flete marítimo, los gastos de puerto
              y despacho, los impuestos de importación y la primera placa. Por eso
              la cotización completa, con cada partida, se confirma por WhatsApp
              antes de pujar: nunca pagas cargos que no estén en tu cotización
              aprobada.
            </p>

            <h3 className="mt-10 text-xl font-bold text-[#08090b]">
              ¿Cuánto tiempo tarda en llegar mi vehículo?
            </h3>
            <p className="mt-3 leading-relaxed text-[#3c3f45]">
              El plazo habitual es de 30 a 45 días desde la compra, según la sede de
              la subasta, la disponibilidad de grúa y la ruta marítima. Hay dos
              relojes que no dependen de nosotros: la ventana de retiro del patio de
              la subasta y la frecuencia de salida de los barcos. En la{" "}
              <Link href="/guias/despues-de-ganar-la-subasta-transporte-flete-aduana" className="font-semibold underline underline-offset-4">
                guía de lo que pasa después de ganar la subasta
              </Link>{" "}
              detallamos cada etapa y qué puede acortar o alargar el proceso.
            </p>

            <h3 className="mt-10 text-xl font-bold text-[#08090b]">
              ¿Cómo se paga? ¿Tengo que pagar todo por adelantado?
            </h3>
            <p className="mt-3 leading-relaxed text-[#3c3f45]">
              No. Los pagos se hacen paso a paso, contra el avance real del proceso:
              primero la compra del vehículo y los cargos de la subasta; después el
              transporte y el flete; y al llegar, los impuestos, la placa y la
              gestión. Cada etapa se documenta con su factura o comprobante, para
              que siempre sepas en qué punto está tu dinero y tu vehículo.
            </p>

            <h3 className="mt-10 text-xl font-bold text-[#08090b]">
              ¿Qué significa que un título sea salvage, rebuilt o clean?
            </h3>
            <p className="mt-3 leading-relaxed text-[#3c3f45]">
              El título es el documento de propiedad en EE. UU. y refleja el
              historial legal de la unidad: <em>clean</em> es un título sin marcas;{" "}
              <em>salvage</em> indica que una aseguradora lo declaró pérdida o que
              sufrió un evento (normalmente un golpe) y así quedó registrado;{" "}
              <em>rebuilt</em> es un salvage que ya fue reparado e inspeccionado en
              su estado. Un título salvage no significa automáticamente un vehículo
              destruido: por eso evaluamos el golpe foto por foto y solo publicamos
              unidades de golpe leve. Lo explicamos a fondo en el artículo{" "}
              <Link href="/blog/clean-title-salvage-rebuilt-diferencias" className="font-semibold underline underline-offset-4">
                Clean Title, Salvage y Rebuilt: diferencias
              </Link>
              .
            </p>

            <h3 className="mt-10 text-xl font-bold text-[#08090b]">
              ¿Qué impuestos paga un vehículo importado en República Dominicana?
            </h3>
            <p className="mt-3 leading-relaxed text-[#3c3f45]">
              En términos generales, la importación paga los gravámenes que fija la
              DGA sobre el valor del vehículo (valor CIF: costo, seguro y flete),
              el ITBIS cuando aplica y, ya en el registro, el impuesto de primera
              placa que administra la DGII según su tabla oficial de valores. Los
              vehículos híbridos pueden beneficiarse de la reducción del 50 % de la
              Ley 103-13 si se reclama correctamente. Las cifras exactas dependen
              del vehículo y de la tabla vigente, por eso no publicamos montos
              cerrados por modelo: tu cotización los calcula con la tabla oficial
              antes de que decidas. El detalle por partida está en la{" "}
              <Link href="/guias/primera-placa-e-impuestos-vehiculo-importado-rd" className="font-semibold underline underline-offset-4">
                guía de primera placa e impuestos
              </Link>
              .
            </p>

            <h3 className="mt-10 text-xl font-bold text-[#08090b]">
              ¿Cuánto cuesta el flete y qué incluye?
            </h3>
            <p className="mt-3 leading-relaxed text-[#3c3f45]">
              El costo de mover el vehículo tiene dos tramos: la grúa interna en
              EE. UU., que depende de la distancia entre el patio de la subasta y el
              puerto (por eso la cotizamos lote por lote, no con una tarifa
              genérica), y el flete marítimo hasta el puerto dominicano, que
              depende de la ruta y la naviera. Ambos aparecen como partidas
              separadas en tu cotización, junto con los gastos de puerto y despacho
              en RD.
            </p>

            <h3 className="mt-10 text-xl font-bold text-[#08090b]">
              ¿Puedo importar un vehículo que no esté publicado en el catálogo?
            </h3>
            <p className="mt-3 leading-relaxed text-[#3c3f45]">
              Sí. Si tienes un lote de Copart o IAAI identificado —o un modelo y año
              en mente— lo evaluamos y te cotizamos su importación completa. Usa el
              formulario de{" "}
              <Link href="/solicitar-vehiculo" className="font-semibold underline underline-offset-4">
                solicitar vehículo
              </Link>{" "}
              o escríbenos por WhatsApp con el enlace o el número de lote.
            </p>

            <h3 className="mt-10 text-xl font-bold text-[#08090b]">
              ¿Valcron repara los vehículos que importa?
            </h3>
            <p className="mt-3 leading-relaxed text-[#3c3f45]">
              No somos un taller. Nuestro servicio es la gestión de compra,
              importación y entrega. Publicamos solo unidades de golpe leve y te
              mostramos las fotos y el reporte del lote tal como salen de la
              subasta, para que conozcas el alcance real del golpe antes de decidir;
              si la unidad necesita reparación en RD, te orientamos sobre lo que
              implicaría según el daño documentado.
            </p>

            <h3 className="mt-10 text-xl font-bold text-[#08090b]">
              ¿Puedo financiar mi compra?
            </h3>
            <p className="mt-3 leading-relaxed text-[#3c3f45]">
              Para el inventario local trabajamos con bancos y financieras locales,
              y puedes estimar tu cuota en la{" "}
              <Link href="/calculadoras/financiamiento" className="font-semibold underline underline-offset-4">
                calculadora de financiamiento
              </Link>
              . En la importación por encargo, los pagos del proceso se hacen por
              etapas directamente con Valcron, como se explica más arriba.
            </p>
          </div>
        </PageContainer>
      </Section>
    </main>
  );
}
