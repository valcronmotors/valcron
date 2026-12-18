import { evaluateTitleEligibility } from "@/lib/auctions/eligibility";
import type { PublicVehicle } from "@/types/vehicle";

/**
 * Elegibilidad pública para importar a RD (Fase 1, Función 10 del plan
 * 2026-12-17). Reglas visibles para el cliente, sobre datos ya publicados:
 * - Título no junk (junk, parts-only, certificado de destrucción o no
 *   reparable nunca reciben el sello).
 * - Año dentro de la regla de 5 años de RD para vehículos de pasajeros.
 * - Sin volante a la derecha: el VIN que comienza con «J» es de mercado
 *   japonés (volante a la derecha); sin VIN verificable no se otorga el sello.
 *
 * Devuelve "unknown" cuando falta un dato para verificar: en ese caso no se
 * muestra sello ni aviso, porque no se puede afirmar ninguna de las dos cosas.
 */
export type PublicEligibility =
  | { status: "eligible" }
  | { status: "ineligible"; reasons: string[] }
  | { status: "unknown" };

/** RD matricula vehículos de pasajeros de hasta 5 años de modelo. */
export function minimumImportableYear(now: Date = new Date()) {
  return now.getFullYear() - 5;
}

export function publicImportEligibility(
  vehicle: Pick<PublicVehicle, "titleType" | "year" | "ano" | "vin">,
  now: Date = new Date(),
): PublicEligibility {
  const reasons: string[] = [];
  let unknown = false;

  const title = evaluateTitleEligibility(vehicle.titleType);
  if (title.verdict === "blocked") {
    reasons.push("Título no aceptado para importar a RD (junk / no reparable).");
  } else if (title.verdict === "review") {
    unknown = true;
  }

  const year = vehicle.year || vehicle.ano || 0;
  if (!year) {
    unknown = true;
  } else if (year < minimumImportableYear(now)) {
    reasons.push(
      `Año ${year}: fuera de la regla de 5 años para matricular en RD.`,
    );
  }

  const vin = (vehicle.vin ?? "").trim().toUpperCase();
  if (!vin) {
    unknown = true;
  } else if (vin.startsWith("J")) {
    reasons.push("Vehículo de mercado japonés (volante a la derecha): no se matricula en RD.");
  }

  if (reasons.length) return { status: "ineligible", reasons };
  if (unknown) return { status: "unknown" };
  return { status: "eligible" };
}
