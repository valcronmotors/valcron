"use client";

import { useState } from "react";
import { attributionPayload } from "@/lib/attribution";
import { trackGaEvent } from "@/lib/ga-events";
import { SITE } from "@/lib/site";

const fieldClass = "field-input";

const SUBJECTS = [
  "Comprar vehículo",
  "Financiamiento",
  "Seguro del vehículo",
  "Garantía / protección",
  "Vehículo actual",
  "Solicitar vehículo",
  "Comprar en USA",
  "Importar vehículo",
  "Otro",
] as const;

export function QuoteForm({
  submitLabel = "Solicitar asesoría",
  showVehicleInterest = false,
  showSubject = false,
  vehicleId,
  defaultVehicleInterest,
  defaultMessage,
}: {
  submitLabel?: string;
  showVehicleInterest?: boolean;
  showSubject?: boolean;
  vehicleId?: string;
  defaultVehicleInterest?: string;
  defaultMessage?: string;
}) {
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
      const email = String(formData.get("email") ?? "").trim();
      if (!nombre) {
        setError("El nombre es obligatorio.");
        return;
      }
      if (!telefono) {
        setError("El teléfono es obligatorio.");
        return;
      }

      const asunto = String(formData.get("asunto") ?? "").trim();
      const vehiculoInteres = String(formData.get("vehiculoInteres") ?? defaultVehicleInterest ?? "").trim();
      const mensajeBase = String(formData.get("mensaje") ?? "").trim();
      const mensaje = [
        asunto ? `Asunto: ${asunto}` : null,
        vehiculoInteres ? `Vehículo de interés: ${vehiculoInteres}` : null,
        mensajeBase,
      ]
        .filter(Boolean)
        .join("\n");

      const response = await fetch("/api/public/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          telefono,
          email,
          vin: formData.get("vin"),
          vehiculoId: vehicleId,
          attribution: attributionPayload(),
          mensaje,
          empresa: formData.get("empresa"),
        }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(payload.error ?? "No se pudo enviar la solicitud.");
        return;
      }
      setSent(true);
      trackGaEvent("generate_lead", { method: "website_form" });
    } catch {
      setError("No se pudo enviar la solicitud. Intenta de nuevo.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form action={handleSubmit} className="relative grid min-w-0 gap-4 rounded-2xl border border-[#e4e6ea] bg-white p-6 shadow-[0_10px_28px_rgba(20,20,20,0.06)]">
      {error ? (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      ) : null}
      {sent ? (
        <p role="status" className="rounded-lg border border-[#e4e6ea] bg-[#f7f5f1] px-4 py-3 text-sm leading-relaxed text-[#0b0c0e]">
          Recibimos tu mensaje. Un asesor de {SITE.shortName} te contactará pronto para continuar.
        </p>
      ) : (
        <>
          <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
            <label>
              Empresa
              <input name="empresa" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <div className="grid min-w-0 gap-4 md:grid-cols-2">
            <label className="block min-w-0 text-sm text-[#525252]">
              Nombre
              <input name="nombre" required maxLength={120} autoComplete="name" placeholder="Tu nombre" className={fieldClass} />
            </label>
            <label className="block min-w-0 text-sm text-[#525252]">
              Teléfono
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
            {showSubject ? (
              <label className="block min-w-0 text-sm text-[#525252] md:col-span-2">
                ¿En qué podemos ayudarte?
                <select name="asunto" required defaultValue="" className={fieldClass}>
                  <option value="" disabled>
                    Selecciona una opción
                  </option>
                  {SUBJECTS.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            <label className="block min-w-0 text-sm text-[#525252] md:col-span-2">
              Correo (opcional)
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Tu correo electrónico"
                maxLength={160}
                className={fieldClass}
              />
            </label>
            {showVehicleInterest || defaultVehicleInterest ? (
              <label className="block min-w-0 text-sm text-[#525252] md:col-span-2">
                Vehículo de interés
                <input
                  name="vehiculoInteres"
                  defaultValue={defaultVehicleInterest}
                  placeholder="Marca, modelo, año o VIN"
                  className={fieldClass}
                />
              </label>
            ) : (
              <label className="block min-w-0 text-sm text-[#525252] md:col-span-2">
                VIN (opcional)
                <input name="vin" maxLength={17} placeholder="17 caracteres" className={fieldClass} />
              </label>
            )}
          </div>
          <label className="block min-w-0 text-sm text-[#525252]">
            Mensaje
            <textarea
              name="mensaje"
              maxLength={4000}
              defaultValue={defaultMessage}
              placeholder="Cuéntanos marca, modelo, año o el tipo de proceso que te interesa"
              className="field-input mt-2 h-auto min-h-24 py-2"
            />
          </label>
          <button type="submit" disabled={pending || sent} className="btn-primary disabled:opacity-60">
            {pending ? "Enviando..." : submitLabel}
          </button>
        </>
      )}
    </form>
  );
}
