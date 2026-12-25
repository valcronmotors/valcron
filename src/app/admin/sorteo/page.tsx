import type { Metadata } from "next";
import {
  AdminSorteoList,
  type AdminSorteoEntryView,
} from "@/components/admin/AdminSorteoList";
import { createClient } from "@/utils/supabase/server";

export const metadata: Metadata = {
  title: "Sorteo",
};

export default async function AdminSorteoPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("sorteo_entries")
    .select("id, nombre, whatsapp, instagram, utm_source, utm_campaign, created_at")
    .order("created_at", { ascending: false })
    .limit(2000);

  const entries = (data ?? []) as AdminSorteoEntryView[];
  return <AdminSorteoList entries={entries} error={Boolean(error)} />;
}
