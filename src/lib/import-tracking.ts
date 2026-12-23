/**
 * Seguimiento de importación por código (Transformación 2026-12-22, Fase 6).
 * Estados del proceso, en orden: el cliente ve una línea de tiempo con el
 * estado actual de su importación. Sin pujas ni pagos: solo información.
 */
export const IMPORT_TRACKING_STATUSES = [
  { value: "comprado", label: "Comprado en EE. UU.", copy: "Tu vehículo ya se compró a precio fijo Buy It Now." },
  { value: "en_puerto", label: "En puerto de salida", copy: "La grúa lo llevó al puerto y espera su salida en barco." },
  { value: "en_transito", label: "En tránsito marítimo", copy: "Tu vehículo viene en barco hacia República Dominicana (30 a 45 días en total)." },
  { value: "en_aduana", label: "En aduana (RD)", copy: "Llegó a RD: se liquidan impuestos y se gestiona la primera placa." },
  { value: "entregado", label: "Entregado", copy: "Tu vehículo fue entregado. ¡A disfrutarlo!" },
] as const;

export type ImportTrackingStatus = (typeof IMPORT_TRACKING_STATUSES)[number]["value"];

export function isImportTrackingStatus(value: unknown): value is ImportTrackingStatus {
  return (
    typeof value === "string" &&
    IMPORT_TRACKING_STATUSES.some((status) => status.value === value)
  );
}

export type ImportTrackingResult = {
  vehicleLabel: string;
  status: ImportTrackingStatus;
  statusNote: string | null;
  updatedAt: string | null;
};
