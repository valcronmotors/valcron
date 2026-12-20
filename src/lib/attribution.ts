"use client";

/**
 * Captura de fuente de leads (sin GA4 en el sitio): guarda la primera
 * atribución de la sesión —UTM de la URL, referrer y página de llegada—
 * para adjuntarla a cada solicitud del formulario público. Así el admin
 * sabe de qué canal y campaña vino cada lead.
 */
export type LeadAttribution = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  referrer?: string;
  landing?: string;
};

const STORAGE_KEY = "valcron-lead-attribution";
const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

function clean(value: string | null, max = 200): string | undefined {
  const trimmed = (value ?? "").trim().slice(0, max);
  return trimmed ? trimmed : undefined;
}

export function captureAttribution(): LeadAttribution | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as LeadAttribution;
  } catch {
    // sessionStorage no disponible: se captura en el momento.
  }
  const params = new URLSearchParams(window.location.search);
  const attribution: LeadAttribution = {};
  for (const key of UTM_KEYS) {
    const value = clean(params.get(key), 120);
    if (value) attribution[key] = value;
  }
  const referrer = clean(document.referrer);
  if (referrer) attribution.referrer = referrer;
  attribution.landing = window.location.pathname;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attribution));
  } catch {
    // Sin almacenamiento: la atribución viaja igual en este envío.
  }
  return attribution;
}

/** Atribución lista para el POST /api/public/lead (captura si aún no hay). */
export function attributionPayload(): LeadAttribution | null {
  return captureAttribution();
}
