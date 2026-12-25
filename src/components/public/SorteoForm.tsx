"use client";

import { useState } from "react";
import { attributionPayload } from "@/lib/attribution";

const fieldClass = "field-input";

/** Botón principal del sorteo: misma forma del sistema (3.25rem, radio
 * 0.75rem, sin flechitas) en el naranja de la página. */
const orangeButtonClass =
  "inline-flex h-[3.25rem] items-center justify-center rounded-[0.75rem] px-7 text-[0.9375rem] font-bold text-white transition hover:brightness-110 disabled:opacity-60";

/**
 * Formulario de registro del sorteo público (/sorteo).
 * POST /api/public/sorteo → tabla sorteo_entries. Un registro por número
 * de WhatsApp: si el número ya participa, la API responde
 * alreadyRegistered y aquí se muestra ese estado sin tratarlo como error.
 */
export function SorteoForm({
  instagramUrl,
  instagramHandle,
  drawLine,
}: {
  instagramUrl: string;
  instagramHandle: string;
  drawLine: string;
}) {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<"idle" | "sent" | "duplicate">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    if (pending || status !== "idle") return;
    setPending(true);
    setError(null);
    try {
      const nombre = String(formData.get("nombre") ?? "").trim();
      const whatsapp = String(formData.get("whatsapp") ?? "").trim();
      const instagram = String(formData.get("instagram") ?? "").trim();
      if (!nombre) {
        setError("Tu nombre es obligatorio.");
        return;
      }
      if (!whatsapp) {
        setError("Tu WhatsApp es obligatorio.");
        return;
      }
      if (!instagram) {
        setError("Tu usuario de Instagram es obligatorio.");
        return;
      }

      const response = await fetch("/api/public/sorteo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          whatsapp,
          instagram,
          attribution: attributionPayload(),
          empresa: formData.get("empresa"),
        }),
      });
      const payload = (await response.json()) as {
        error?: string;
        data?: { alreadyRegistered?: boolean };
      };
      if (!response.ok) {
        setError(payload.error ?? "No se pudo guardar tu registro.");
        return;
      }
      setStatus(payload.data?.alreadyRegistered ? "duplicate" : "sent");
    } catch {
      setError("No se pudo guardar tu registro. Intenta de nuevo.");
    } finally {
      setPending(false);
    }
  }

  if (status !== "idle") {
    return (
      <div
        className="border border-[#e4e6ea] bg-white px-6 py-8 shadow-[0_24px_60px_-24px_rgba(10,42,94,0.35)] sm:px-8"
        style={{ borderRadius: "var(--radius-card)" }}
      >
        <p role="status" className="font-display text-2xl font-semibold text-[#08090b]">
          {status === "sent" ? "¡Ya estás participando!" : "Este número ya está participando"}
        </p>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-[#676a70]">
          {status === "sent"
            ? "Tu registro quedó guardado. Para que el premio sea tuyo debes ser seguidor de la cuenta al momento del sorteo."
            : "Ese WhatsApp ya tiene un registro en el sorteo. Recuerda: un registro por persona."}{" "}
          {drawLine}.
        </p>
        <a
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
          className={`${orangeButtonClass} mt-6`}
          style={{ backgroundColor: "#e85d04" }}
        >
          Seguir a {instagramHandle}
        </a>
      </div>
    );
  }

  return (
    <div
      className="border border-[#e4e6ea] bg-white px-6 py-8 shadow-[0_24px_60px_-24px_rgba(10,42,94,0.35)] sm:px-8"
      style={{ borderRadius: "var(--radius-card)" }}
    >
      <form action={handleSubmit} className="relative grid gap-4">
        {error ? (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {error}
          </p>
        ) : null}
        <div
          className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
          aria-hidden="true"
        >
          <label>
            Empresa
            <input name="empresa" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <label className="block min-w-0 text-sm font-semibold text-[#08090b]">
          Nombre
          <input
            name="nombre"
            required
            maxLength={120}
            autoComplete="name"
            placeholder="Tu nombre"
            className={fieldClass}
          />
        </label>
        <label className="block min-w-0 text-sm font-semibold text-[#08090b]">
          WhatsApp
          <input
            name="whatsapp"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            maxLength={40}
            placeholder="(809) 555-0100"
            className={fieldClass}
          />
        </label>
        <label className="block min-w-0 text-sm font-semibold text-[#08090b]">
          Usuario de Instagram
          <input
            name="instagram"
            required
            maxLength={60}
            autoComplete="off"
            autoCapitalize="none"
            placeholder="@tu_usuario"
            className={fieldClass}
          />
        </label>
        <div className="mt-2">
          <button
            type="submit"
            disabled={pending}
            className={`${orangeButtonClass} w-full`}
            style={{ backgroundColor: "#e85d04" }}
          >
            {pending ? "Guardando..." : "Quiero participar"}
          </button>
        </div>
      </form>
    </div>
  );
}
