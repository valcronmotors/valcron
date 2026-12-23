"use server";

import { createClient } from "@/utils/supabase/server";
import {
  isImportTrackingStatus,
  type ImportTrackingResult,
} from "@/lib/import-tracking";

/**
 * Consulta pública del seguimiento por código (Fase 6, 2026-12-22).
 * Pasa por la función SECURITY DEFINER track_import(): solo devuelve la
 * fila cuyo código coincide EXACTAMENTE. Si la migración aún no se aplicó
 * en Supabase, la llamada falla y la página cae al aviso por WhatsApp.
 */
export async function lookupImportTracking(
  code: string,
): Promise<
  | { state: "found"; result: ImportTrackingResult }
  | { state: "not_found" }
  | { state: "unavailable" }
> {
  const normalized = code.trim().toUpperCase();
  if (!normalized || normalized.length > 40) return { state: "not_found" };

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.rpc("track_import", {
      p_code: normalized,
    });
    if (error) return { state: "unavailable" };
    if (!data || typeof data !== "object") return { state: "not_found" };
    const row = data as {
      vehicle_label?: unknown;
      status?: unknown;
      status_note?: unknown;
      updated_at?: unknown;
    };
    if (!isImportTrackingStatus(row.status)) return { state: "not_found" };
    return {
      state: "found",
      result: {
        vehicleLabel: typeof row.vehicle_label === "string" ? row.vehicle_label : "",
        status: row.status,
        statusNote: typeof row.status_note === "string" ? row.status_note : null,
        updatedAt: typeof row.updated_at === "string" ? row.updated_at : null,
      },
    };
  } catch {
    return { state: "unavailable" };
  }
}
