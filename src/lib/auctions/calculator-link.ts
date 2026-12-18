import { vehicleDisplayTitle } from "@/lib/vehicles/vehicle-formatters";
import type { PublicVehicle } from "@/types/vehicle";

/**
 * Enlace a la calculadora de importación precargada con un lote publicado
 * (Fase 1, Función 1 del plan 2026-12-17). Precarga la compra estimada en
 * subasta — la calculadora suma fees y demás partidas con su propia tabla,
 * que no se toca — para que el cliente vea el costo total estimado puesto
 * en RD y lo envíe por WhatsApp desde la propia calculadora.
 */
export function importCalculatorHref(vehicle: PublicVehicle): string {
  const params = new URLSearchParams();
  const title = vehicleDisplayTitle(vehicle);
  if (title) params.set("vehiculo", title);
  const year = vehicle.year || vehicle.ano;
  if (year) params.set("ano", String(year));
  params.set("provider", vehicle.source === "iaai" ? "iaai" : "copart");
  const purchase =
    vehicle.pricing.auctionPurchaseEstimateUsd ??
    vehicle.pricing.auctionPriceUsd ??
    null;
  if (purchase != null && Number.isFinite(purchase) && purchase > 0) {
    params.set("precio", String(Math.round(purchase)));
  }
  return `/calculadoras/importacion?${params.toString()}`;
}
