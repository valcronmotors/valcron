import { permanentRedirect } from "next/navigation";

/**
 * La antigua página de texto «Calculadora de subasta» se retiró: la
 * estimación de una unidad de subasta se hace en la calculadora de
 * importación, que ya precarga el lote desde cada ficha y tarjeta.
 */
export default function CalculadoraSubastaPage() {
  permanentRedirect("/calculadoras/importacion");
}
