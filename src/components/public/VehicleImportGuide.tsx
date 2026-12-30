import Link from "next/link";
import { SITE } from "@/lib/site";

/**
 * Bloque editorial permanente de las fichas públicas (añadido 2026-12-30 para
 * dar contenido original y sustancial a cada ficha, corrección AdSense de
 * «contenido de bajo valor»). Es texto general del proceso de importación:
 * no inventa datos del lote ni del vehículo concreto.
 */
export function VehicleImportGuide({
  auction,
  hybrid,
}: {
  auction: boolean;
  hybrid: boolean;
}) {
  return (
    <section className="mt-16 max-w-3xl">
      <h2 className="font-display text-2xl font-bold tracking-tight text-[#08090b]">
        Cómo se importa un vehículo como este
      </h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-[#3a3d42]">
        {auction ? (
          <p>
            Este vehículo se vende en una subasta de Estados Unidos y Valcron Motors
            lo compra por encargo para ti: tú eres el dueño desde el momento de la
            compra y nosotros gestionamos cada paso hasta entregártelo en República
            Dominicana. El precio que ves en esta ficha es la puja o referencia de
            subasta, no el costo final puesto en RD: al ganar la unidad se suman los
            cargos de la subasta, el transporte interno en EE. UU., el flete
            marítimo, el despacho de aduana y los impuestos y la primera placa que
            correspondan según la tabla oficial vigente. Antes de pujar recibes la
            cotización completa por WhatsApp, partida por partida, y solo avanzamos
            con tu aprobación.
          </p>
        ) : (
          <p>
            Este vehículo forma parte del inventario que Valcron Motors gestiona
            para entrega en República Dominicana. Si la unidad está en proceso de
            importación, el camino es el mismo que aplicamos a cada encargo: compra
            documentada en Estados Unidos, transporte interno, flete marítimo,
            despacho ante la Dirección General de Aduanas (DGA) y registro con su
            primera placa a nombre del comprador. Cada costo se explica partida por
            partida antes de cerrar la operación, sin cargos sorpresa.
          </p>
        )}
        <p>
          El proceso completo tiene pasos definidos: primero se evalúa la unidad
          (fotos del lote, tipo de título, tipo de golpe y condición de manejo);
          después se compra y se libera del patio de la subasta dentro de la
          ventana que esta permite, para evitar recargos de almacenaje; luego viaja
          en grúa al puerto, se embarca con su Bill of Lading y, al llegar al país,
          se despacha en aduana y se gestiona la primera placa ante la DGII. El
          plazo total habitual ronda de 30 a 45 días desde la compra, según la sede
          de la subasta y la ruta marítima. Los pagos se hacen por etapas, contra el
          avance real del proceso, no todo por adelantado.
        </p>
        <p>
          Sobre el título: en Estados Unidos un vehículo puede tener título{" "}
          <em>clean</em> (limpio), <em>salvage</em> (de salvamento, por un golpe u
          otro evento reportado por la aseguradora) o <em>rebuilt</em> (salvage ya
          reparado e inspeccionado en su estado). Valcron solo publica unidades de
          golpe leve y condición verificable, y te explica qué título trae la unidad
          que te interesa y qué implica para su registro en RD antes de que
          decidas. Tampoco somos un taller: si la unidad requiere reparación, te
          orientamos sobre el alcance del golpe con las fotos y el reporte del lote
          para que decidas con información real.
        </p>
        {hybrid ? (
          <p>
            Como es un vehículo híbrido, aplica además la Ley 103-13 de incentivos a
            las energías renovables, que contempla una reducción del 50 % en
            determinados impuestos de importación y de primera placa cuando el
            beneficio se reclama correctamente en aduana y en el registro. En
            nuestra guía de híbridos explicamos dónde se pide ese beneficio y dónde
            se pierde si no se hace bien.
          </p>
        ) : null}
        <p>
          Si quieres profundizar antes de cotizar, lee la{" "}
          <Link
            href="/guias/importar-vehiculo-estados-unidos-republica-dominicana"
            className="font-semibold text-[#08090b] underline-offset-4 hover:underline"
          >
            guía completa de importación paso a paso
          </Link>
          , la guía de{" "}
          <Link
            href="/guias/despues-de-ganar-la-subasta-transporte-flete-aduana"
            className="font-semibold text-[#08090b] underline-offset-4 hover:underline"
          >
            qué pasa después de ganar la subasta
          </Link>{" "}
          y las{" "}
          <Link
            href="/preguntas-frecuentes"
            className="font-semibold text-[#08090b] underline-offset-4 hover:underline"
          >
            preguntas frecuentes
          </Link>
          . Y cuando quieras números de esta unidad, escríbenos por WhatsApp al{" "}
          {SITE.whatsappDisplay}: la cotización y el desglose se confirman por ahí,
          sin compromiso.
        </p>
      </div>
    </section>
  );
}
