"use client";

import { Trophy } from "lucide-react";
import {
  AdminEmptyState,
  AdminNotice,
  AdminPageHeader,
  AdminSecondaryButton,
} from "@/components/admin/ui";
import { formatAdminDate } from "@/lib/admin-copy";

export type AdminSorteoEntryView = {
  id: string;
  nombre: string;
  whatsapp: string;
  instagram: string;
  utm_source: string | null;
  utm_campaign: string | null;
  created_at: string;
};

function csvCell(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

function exportCsv(entries: AdminSorteoEntryView[]) {
  const header = ["Fecha", "Nombre", "WhatsApp", "Instagram", "UTM Source", "UTM Campaign"];
  const rows = entries.map((entry) =>
    [
      new Date(entry.created_at).toLocaleString("es-DO"),
      entry.nombre,
      entry.whatsapp,
      entry.instagram,
      entry.utm_source ?? "",
      entry.utm_campaign ?? "",
    ]
      .map((cell) => csvCell(String(cell)))
      .join(","),
  );
  const blob = new Blob([[header.map(csvCell).join(","), ...rows].join("\n")], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "sorteo-participantes.csv";
  link.click();
  URL.revokeObjectURL(url);
}

export function AdminSorteoList({
  entries,
  error,
}: {
  entries: AdminSorteoEntryView[];
  error: boolean;
}) {
  return (
    <div className="grid gap-6">
      <AdminPageHeader
        title="Sorteo"
        subtitle="Participaciones registradas en valcronmotors.com/sorteo. Un registro por número de WhatsApp."
        count={`${entries.length} participaciones`}
        actions={
          entries.length > 0 ? (
            <AdminSecondaryButton type="button" onClick={() => exportCsv(entries)}>
              Exportar CSV
            </AdminSecondaryButton>
          ) : undefined
        }
      />
      {error ? (
        <AdminNotice tone="warning">
          No pudimos cargar las participaciones. Si la tabla aún no existe,
          aplica la migración{" "}
          <strong>20261225170000_sorteo_entries.sql</strong> en el SQL Editor
          de Supabase y recarga esta página.
        </AdminNotice>
      ) : null}

      {!error && entries.length === 0 ? (
        <AdminEmptyState
          icon={Trophy}
          title="Sin participaciones todavía"
          copy="Cuando alguien se registre en /sorteo, su nombre, WhatsApp e Instagram aparecerán aquí."
        />
      ) : null}

      {entries.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-[var(--admin-border)] bg-[var(--admin-surface)]">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--admin-border)] text-xs uppercase tracking-wide text-[var(--admin-text-muted)]">
                <th className="px-4 py-3 font-medium">Fecha</th>
                <th className="px-4 py-3 font-medium">Nombre</th>
                <th className="px-4 py-3 font-medium">WhatsApp</th>
                <th className="px-4 py-3 font-medium">Instagram</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr
                  key={entry.id}
                  className="border-b border-[var(--admin-border)] last:border-0"
                >
                  <td className="whitespace-nowrap px-4 py-3 text-[var(--admin-text-secondary)]">
                    {formatAdminDate(entry.created_at)}
                  </td>
                  <td className="px-4 py-3 font-medium text-[var(--admin-text)]">
                    {entry.nombre}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-[var(--admin-text-secondary)]">
                    {entry.whatsapp}
                  </td>
                  <td className="px-4 py-3 text-[var(--admin-text-secondary)]">
                    @{entry.instagram}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
