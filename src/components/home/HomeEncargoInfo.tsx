import Link from "next/link";
import { PageContainer, Section } from "@/components/public/layout";

export function HomeEncargoInfo() {
  return (
    <Section className="section-light bg-white" id="sobre-valcron">
      <PageContainer>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a54d1c]">
          Valcron Motors Group
        </p>
        <h2 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-[#08090b]">
          Un dealer importador en Santo Domingo Este, con el proceso explicado
        </h2>
        <div className="mt-5 grid max-w-none gap-5 text-[length:var(--text-body-lg)] leading-relaxed text-[#3c3f45] lg:grid-cols-3 lg:gap-8">
          <p>
            Valcron Motors Group SRL es un dealer importador registrado (RNC
            133628988) con Licencia de Distribuidor Importador de la DGII vigente
            hasta 2031. Desde Santo Domingo Este vendemos vehículos de inventario
            local ya disponibles en el país y, sobre todo, importamos por encargo
            desde las subastas de Estados Unidos para clientes que quieren elegir
            una unidad específica: la SUV o la pickup exacta, del año y la versión
            que buscan, en vez de conformarse con el stock del momento.
          </p>
          <p>
            La importación por encargo funciona como un servicio de gestión, no
            como una venta disfrazada. El cliente es el dueño del vehículo desde
            la compra y paga sus costos reales —compra estimada, fees de subasta,
            grúa, flete, impuestos y primera placa— cada uno con su documento.
            Valcron cobra la gestión por tramos según el valor del vehículo
            puesto en República Dominicana. Por eso el precio publicado de una
            unidad de subasta en este sitio es compra estimada + fees + US$1,500:
            el punto de partida del encargo, con el resto cotizado aparte y sin
            letra pequeña.
          </p>
          <p>
            Antes de decidir, puedes informarte con contenido propio y
            verificable: la{" "}
            <Link
              href="/guias/importacion-por-encargo"
              className="font-semibold text-[#2b6cff] underline underline-offset-4"
            >
              guía de importación por encargo
            </Link>{" "}
            recorre el proceso paso a paso, la{" "}
            <Link
              href="/guias/hibridos-ley-103-13"
              className="font-semibold text-[#2b6cff] underline underline-offset-4"
            >
              guía de híbridos y Ley 103-13
            </Link>{" "}
            explica cómo se aplica la reducción del 50 % en aduana y en la
            primera placa, y las{" "}
            <Link
              href="/preguntas-frecuentes"
              className="font-semibold text-[#2b6cff] underline underline-offset-4"
            >
              preguntas frecuentes
            </Link>{" "}
            resumen costos, tiempos orientativos y formas de pago de la gestión.
            Si ya tienes una unidad en mente, escríbenos por WhatsApp al (829)
            321-1271 y la cotizamos contigo.
          </p>
        </div>
      </PageContainer>
    </Section>
  );
}
