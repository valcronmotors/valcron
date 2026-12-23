"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { publicActionError } from "@/lib/action-errors";
import { requireAdmin } from "@/lib/auth";
import { isImportTrackingStatus } from "@/lib/import-tracking";
import { createClient } from "@/utils/supabase/server";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function generateTrackingCode() {
  return `VAL-${randomBytes(4).toString("hex").toUpperCase()}`;
}

/**
 * Gestión de códigos de seguimiento (Fase 6, 2026-12-22) desde
 * /admin/seguimiento. Requiere la migración 20261222220000_import_tracking:
 * si la tabla no existe todavía, las acciones devuelven el error de
 * Supabase y el panel muestra el aviso de migración pendiente.
 */
export async function createImportOrder(formData: FormData) {
  await requireAdmin();
  const vehicleLabel = String(formData.get("vehicle_label") ?? "").trim();
  const customerName = String(formData.get("customer_name") ?? "").trim();
  if (!vehicleLabel) {
    return { error: "Escribe el vehículo (año, marca y modelo)." };
  }

  const supabase = await createClient();
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const { error } = await supabase.from("import_orders").insert({
      code: generateTrackingCode(),
      vehicle_label: vehicleLabel,
      customer_name: customerName || null,
      status: "comprado",
    });
    if (!error) {
      revalidatePath("/admin/seguimiento");
      return { error: null };
    }
    if (!/duplicate|unique/i.test(error.message)) {
      return {
        error: publicActionError(error, "No se pudo crear el código de seguimiento."),
      };
    }
  }
  return { error: "No se pudo generar un código único. Inténtalo de nuevo." };
}

export async function setImportOrderStatus(orderId: string, status: string) {
  await requireAdmin();
  if (!UUID_RE.test(orderId) || !isImportTrackingStatus(status)) {
    return { error: "Datos inválidos." };
  }
  const supabase = await createClient();
  const { error } = await supabase
    .from("import_orders")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", orderId);
  if (error) {
    return { error: publicActionError(error, "No se pudo actualizar el estado.") };
  }
  revalidatePath("/admin/seguimiento");
  return { error: null };
}

export async function setImportOrderNote(orderId: string, note: string) {
  await requireAdmin();
  if (!UUID_RE.test(orderId)) return { error: "Datos inválidos." };
  const supabase = await createClient();
  const { error } = await supabase
    .from("import_orders")
    .update({ status_note: note.trim() || null, updated_at: new Date().toISOString() })
    .eq("id", orderId);
  if (error) {
    return { error: publicActionError(error, "No se pudo guardar la nota.") };
  }
  revalidatePath("/admin/seguimiento");
  return { error: null };
}

export async function deleteImportOrder(orderId: string) {
  await requireAdmin();
  if (!UUID_RE.test(orderId)) return { error: "Datos inválidos." };
  const supabase = await createClient();
  const { error } = await supabase.from("import_orders").delete().eq("id", orderId);
  if (error) {
    return { error: publicActionError(error, "No se pudo eliminar el código.") };
  }
  revalidatePath("/admin/seguimiento");
  return { error: null };
}
