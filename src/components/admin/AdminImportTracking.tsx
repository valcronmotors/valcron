"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { PackageSearch, Trash2 } from "lucide-react";
import {
  createImportOrder,
  deleteImportOrder,
  setImportOrderNote,
  setImportOrderStatus,
} from "@/app/actions/import-orders";
import {
  AdminEmptyState,
  AdminField,
  AdminInput,
  AdminNotice,
  AdminPageHeader,
  AdminPrimaryButton,
  AdminSelect,
} from "@/components/admin/ui";
import { formatAdminDate } from "@/lib/admin-copy";
import { IMPORT_TRACKING_STATUSES } from "@/lib/import-tracking";

export type AdminImportOrderView = {
  id: string;
  code: string;
  vehicle_label: string;
  customer_name: string | null;
  status: string;
  status_note: string | null;
  created_at: string;
  updated_at: string;
};

export function AdminImportTracking({
  orders,
  error,
}: {
  orders: AdminImportOrderView[];
  error: boolean;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});

  const run = (action: () => Promise<{ error: string | null }>) => {
    startTransition(async () => {
      const result = await action();
      setMessage(result.error);
      if (!result.error) router.refresh();
    });
  };

  return (
    <div>
      <AdminPageHeader
        title="Seguimiento de importaciones"
        subtitle="Códigos para que el cliente vea el estado de su importación en /seguimiento. Sin pagos ni datos sensibles: solo el estado."
      />
      {error ? (
        <AdminNotice tone="warning">
          No pudimos cargar los códigos. Si la tabla aún no existe, aplica la
          migración <strong>20261222220000_import_tracking.sql</strong> en el
          SQL Editor de Supabase y recarga esta página.
        </AdminNotice>
      ) : null}
      {message ? <AdminNotice tone="warning">{message}</AdminNotice> : null}

      <form
        className="mt-6 grid gap-4 rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-surface)] p-4 md:grid-cols-[1fr_1fr_auto] md:items-end"
        action={(formData) => run(() => createImportOrder(formData))}
      >
        <AdminField label="Vehículo (año, marca y modelo)">
          <AdminInput name="vehicle_label" required placeholder="2022 Toyota RAV4 XLE" />
        </AdminField>
        <AdminField label="Cliente (opcional)">
          <AdminInput name="customer_name" placeholder="Nombre del cliente" />
        </AdminField>
        <AdminPrimaryButton type="submit" disabled={pending}>
          Crear código
        </AdminPrimaryButton>
      </form>

      <div className="mt-6 space-y-3">
        {orders.length === 0 && !error ? (
          <AdminEmptyState
            icon={PackageSearch}
            title="Sin códigos todavía"
            copy="Crea el primer código cuando se compre un vehículo para un cliente y entrégaselo por WhatsApp."
          />
        ) : null}
        {orders.map((order) => (
          <article
            key={order.id}
            className="grid gap-3 rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-surface)] p-4 lg:grid-cols-[auto_1fr_auto] lg:items-center"
          >
            <div>
              <p className="font-mono text-base font-bold tracking-wide">{order.code}</p>
              <p className="text-xs text-[var(--admin-text-muted)]">
                Creado {formatAdminDate(order.created_at)} · Actualizado {formatAdminDate(order.updated_at)}
              </p>
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{order.vehicle_label}</p>
              <p className="truncate text-xs text-[var(--admin-text-muted)]">
                {order.customer_name || "Sin nombre de cliente"}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <AdminInput
                  value={notes[order.id] ?? order.status_note ?? ""}
                  onChange={(event) =>
                    setNotes((prev) => ({ ...prev, [order.id]: event.target.value }))
                  }
                  placeholder="Nota visible para el cliente (opcional)"
                  className="min-w-56 flex-1"
                />
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => run(() => setImportOrderNote(order.id, notes[order.id] ?? ""))}
                  className="text-xs font-semibold underline underline-offset-4"
                >
                  Guardar nota
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <AdminSelect
                value={order.status}
                disabled={pending}
                onChange={(event) => run(() => setImportOrderStatus(order.id, event.target.value))}
                aria-label={`Estado de ${order.code}`}
              >
                {IMPORT_TRACKING_STATUSES.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </AdminSelect>
              <button
                type="button"
                disabled={pending}
                onClick={() => run(() => deleteImportOrder(order.id))}
                aria-label={`Eliminar código ${order.code}`}
                className="rounded-lg border border-[var(--admin-border)] p-2 text-[var(--admin-text-muted)] hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
