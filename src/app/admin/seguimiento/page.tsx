import type { Metadata } from "next";
import {
  AdminImportTracking,
  type AdminImportOrderView,
} from "@/components/admin/AdminImportTracking";
import { createClient } from "@/utils/supabase/server";

export const metadata: Metadata = {
  title: "Seguimiento de importaciones",
};

export default async function AdminSeguimientoPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("import_orders")
    .select("id, code, vehicle_label, customer_name, status, status_note, created_at, updated_at")
    .order("created_at", { ascending: false });

  const orders = (data ?? []) as AdminImportOrderView[];
  return <AdminImportTracking orders={orders} error={Boolean(error)} />;
}
