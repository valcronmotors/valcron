"use client";

import { useState, useTransition } from "react";
import { lookupImportTracking } from "@/app/actions/tracking";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import {
  IMPORT_TRACKING_STATUSES,
  type ImportTrackingResult,
} from "@/lib/import-tracking";
import { whatsappHref } from "@/lib/site";

type LookupState =
  | { kind: "idle" }
  | { kind: "not_found" }
  | { kind: "unavailable" }
  | { kind: "found"; result: ImportTrackingResult };

/**
 * Buscador de seguimiento (Transformación 2026-12-22, Fase 6): el cliente
 * escribe el código que le entregó Valcron y ve la línea de tiempo de su
 * importación. Si el servicio aún no está activo (migración pendiente),
 * cae con elegancia al WhatsApp.
 */
export function ImportTrackingLookup() {
  const [code, setCode] = useState("");
  const [state, setState] = useState<LookupState>({ kind: "idle" });
  const [pending, startTransition] = useTransition();

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const value = code.trim();
    if (!value) return;
    startTransition(async () => {
      const outcome = await lookupImportTracking(value);
      if (outcome.state === "found") {
        setState({ kind: "found", result: outcome.result });
      } else {
        setState({ kind: outcome.state });
      }
    });
  };

  return (
    <div>
      <form
        onSubmit={submit}
        className="flex flex-col gap-3 sm:flex-row"
        aria-label="Consultar estado de importación"
      >
        <input
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder="Tu código, ej. VAL-1A2B3C4D"
          autoComplete="off"
          className="min-h-12 flex-1 rounded-xl border border-[#d8dbe0] bg-white px-4 text-base text-[#08090b] outline-none transition focus:border-[#08090b]"
        />
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#08090b] px-6 text-base font-semibold text-white transition hover:bg-[#1c1e22] disabled:opacity-60"
        >
          {pending ? "Buscando…" : "Ver estado"}
        </button>
      </form>

      {state.kind === "not_found" ? (
        <p className="mt-5 rounded-xl border border-[#f0dcb2] bg-[#fdf3e3] px-4 py-3 text-sm leading-relaxed text-[#8a5a00]">
          No encontramos ese código. Revísalo tal como te lo entregamos o
          escríbenos por WhatsApp y te confirmamos el estado al momento.
        </p>
      ) : null}

      {state.kind === "unavailable" ? (
        <div className="mt-5 rounded-xl border border-[#e4e6ea] bg-white px-4 py-4">
          <p className="text-sm leading-relaxed text-[#3a3d42]">
            La consulta en línea estará disponible muy pronto. Mientras tanto,
            escríbenos por WhatsApp con tu código y te decimos el estado de tu
            importación al momento.
          </p>
          <a
            href={whatsappHref(
              `Hola Valcron, quiero saber el estado de mi importación. Mi código es: ${code.trim().toUpperCase()}`,
            )}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#128c4b] px-5 text-sm font-semibold text-white transition hover:bg-[#0e703c]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Preguntar por WhatsApp
          </a>
        </div>
      ) : null}

      {state.kind === "found" ? (
        <div className="mt-6 rounded-2xl border border-[#e8eaed] bg-white p-5 sm:p-6">
          <h3 className="font-display text-xl font-bold tracking-tight text-[#08090b]">
            {state.result.vehicleLabel}
          </h3>
          {state.result.updatedAt ? (
            <p className="mt-1 text-xs text-[#8a8d91]">
              Actualizado el{" "}
              {new Intl.DateTimeFormat("es-DO", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              }).format(new Date(state.result.updatedAt))}
            </p>
          ) : null}
          <ol className="mt-5 space-y-0">
            {IMPORT_TRACKING_STATUSES.map((step, index) => {
              const currentIndex = IMPORT_TRACKING_STATUSES.findIndex(
                (item) => item.value === state.result.status,
              );
              const done = index < currentIndex;
              const current = index === currentIndex;
              return (
                <li key={step.value} className="relative flex gap-4 pb-5 last:pb-0">
                  {index < IMPORT_TRACKING_STATUSES.length - 1 ? (
                    <span
                      aria-hidden
                      className={`absolute left-[13px] top-7 h-[calc(100%-1.5rem)] w-0.5 ${done || current ? "bg-[#128c4b]" : "bg-[#e4e6ea]"}`}
                    />
                  ) : null}
                  <span
                    aria-hidden
                    className={`z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                      current
                        ? "border-[#128c4b] bg-[#128c4b] text-white"
                        : done
                          ? "border-[#128c4b] bg-[#e8f7ee] text-[#0e703c]"
                          : "border-[#e4e6ea] bg-white text-[#8a8d91]"
                    }`}
                  >
                    {done ? "✓" : index + 1}
                  </span>
                  <div className="min-w-0 pt-0.5">
                    <p
                      className={`text-sm font-semibold ${current ? "text-[#08090b]" : done ? "text-[#3a3d42]" : "text-[#8a8d91]"}`}
                    >
                      {step.label}
                      {current ? " · Estado actual" : ""}
                    </p>
                    {current ? (
                      <p className="mt-0.5 text-sm leading-relaxed text-[#676a70]">
                        {step.copy}
                      </p>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
          {state.result.statusNote ? (
            <p className="mt-4 rounded-xl bg-[#f8f9fa] px-4 py-3 text-sm leading-relaxed text-[#3a3d42]">
              <strong className="font-semibold text-[#08090b]">Nota de Valcron:</strong>{" "}
              {state.result.statusNote}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
