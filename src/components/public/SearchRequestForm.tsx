"use client";

import { useState } from "react";
import { attributionPayload } from "@/lib/attribution";
import { SITE } from "@/lib/site";

const fieldClass = "field-input";

/**
 * Captura en estado vacío de /subastas (Fase 1, Función 7 del plan
 * 2026-12-17): cuando un filtro no devuelve resultados, el visitante deja
 * modelo, presupuesto y WhatsApp y se crea un lead igual que los demás
 * formularios públicos (POST /api/public/lead → Solicitudes del admin).
 */
export function SearchRequestForm() {
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    if (pending || sent) return;
    setPending(true);
    setError(null);
    try {
      const nombre = String(formData.get("nombre") ?? "").trim();
      const telefono = String(formData.get("telefono") ?? "").trim();
      const modelo = String(formData.get("modelo") ?? "").trim();
      const presupuesto = String(formData.get("presupuesto") ?? "").trim();
      if (!nombre) {
        setError("Tu nombre es obligatorio.");
        return;
      }
      if (!telefono) {
        setError("Tu WhatsApp es obligatorio.");
        return;
      }
      if (!modelo) {
        setError("Dinos qué vehículo buscas.");
        return;
      }
      const mensaje = [
        "Te lo buscamos (sin resultados en subastas):",
        `Vehículo que busca: ${modelo}`,
        presupuesto ? `Presupuesto: US$ ${presupuesto}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      const response = await fetch("/api/public/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          telefono,
          mensaje,
          attribution: attributionPayload(),
          empresa: formData.get("empresa"),
        }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(payload.error ?? "No se pudo enviar la solicitud.");
        return;
      }
      setSent(true);
    } catch {
      setError("No se pudo enviar la solicitud. Intenta de nuevo.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div
      className="border border-[#e4e6ea] bg-[#f7f8fa] px-5 py-6 sm:px-7 sm:py-7 md:px-8"
      style={{ borderRadius: "var(--radius-card)" }}
    >
      <p className="font-display text-lg font-semibold text-[#08090b] md:text-xl">
        Te lo buscamos
      </p>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#676a70]">
        No apareció con esos filtros, pero lo conseguimos en subasta en EE. UU.
        Déjanos el modelo, tu presupuesto y tu WhatsApp, y te avisamos con
        opciones.
      </p>
      {sent ? (
        <p
          role="status"
          className="mt-4 rounded-lg border border-[#e4e6ea] bg-white px-4 py-3 text-sm leading-relaxed text-[#0b0c0e]"
        >
          Recibimos tu búsqueda. Un asesor de {SITE.shortName} te contactará
          por WhatsApp con opciones.
        </p>
      ) : (
        <form
          action={handleSubmit}
          className="relative mt-4 grid gap-3 sm:grid-cols-2"
        >
          {error ? (
            <p
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 sm:col-span-2"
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
          <label className="block min-w-0 text-sm text-[#525252]">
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
          <label className="block min-w-0 text-sm text-[#525252]">
            WhatsApp
            <input
              name="telefono"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              maxLength={40}
              placeholder={SITE.whatsappDisplay}
              className={fieldClass}
            />
          </label>
          <label className="block min-w-0 text-sm text-[#525252]">
            ¿Qué vehículo buscas?
            <input
              name="modelo"
              required
              maxLength={120}
              placeholder="Marca, modelo y año"
              className={fieldClass}
            />
          </label>
          <label className="block min-w-0 text-sm text-[#525252]">
            Presupuesto (US$)
            <input
              name="presupuesto"
              type="number"
              min={0}
              inputMode="numeric"
              placeholder="Ej.: 15000"
              className={fieldClass}
            />
          </label>
          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <button
              type="submit"
              disabled={pending}
              className="btn-primary disabled:opacity-60"
            >
              {pending ? "Enviando..." : "Quiero que me lo busquen"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
