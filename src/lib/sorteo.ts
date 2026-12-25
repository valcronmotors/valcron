/**
 * Validación del registro público del sorteo (/sorteo).
 * Un registro por persona = un registro por número de WhatsApp: la
 * unicidad se aplica sobre los dígitos normalizados (RD usa números de
 * 10 dígitos con código de país 1), no sobre el texto tal como llega.
 */

export type SorteoEntryInput = {
  nombre?: unknown;
  whatsapp?: unknown;
  instagram?: unknown;
  utm?: unknown;
};

export type ValidatedSorteoEntry = {
  nombre: string;
  whatsapp: string;
  whatsapp_digits: string;
  instagram: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
  utm_term: string | null;
};

const INSTAGRAM_RE = /^[A-Za-z0-9._]{1,30}$/;
const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

function text(value: unknown, max: number) {
  return String(value ?? "").trim().slice(0, max);
}

/**
 * Normaliza un teléfono a dígitos con código de país: 10 dígitos (RD sin
 * el 1) reciben el prefijo 1; 11 dígitos deben empezar en 1. Cualquier
 * otra forma devuelve null.
 */
export function normalizeWhatsappDigits(value: unknown): string | null {
  const digits = String(value ?? "").replace(/\D/g, "");
  if (digits.length === 10) return `1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return digits;
  return null;
}

/** Usuario de Instagram sin la @ inicial, o null si no es válido. */
export function normalizeInstagramHandle(value: unknown): string | null {
  const handle = text(value, 60).replace(/^@+/, "").trim();
  if (!handle || !INSTAGRAM_RE.test(handle)) return null;
  if (handle.startsWith(".") || handle.endsWith(".")) return null;
  return handle;
}

export function validateSorteoEntry(input: SorteoEntryInput): {
  data: ValidatedSorteoEntry | null;
  error: string | null;
} {
  const nombre = text(input.nombre, 120);
  const whatsapp = text(input.whatsapp, 40);
  const whatsappDigits = normalizeWhatsappDigits(input.whatsapp);
  const instagram = normalizeInstagramHandle(input.instagram);

  if (!nombre || nombre.length < 2) {
    return { data: null, error: "Indica tu nombre." };
  }
  if (!whatsapp || !whatsappDigits) {
    return {
      data: null,
      error: "Indica un número de WhatsApp válido (10 dígitos).",
    };
  }
  if (!instagram) {
    return {
      data: null,
      error: "Indica tu usuario de Instagram (sin la @).",
    };
  }

  const utmRecord =
    input.utm && typeof input.utm === "object" && !Array.isArray(input.utm)
      ? (input.utm as Record<string, unknown>)
      : {};
  const utm = Object.fromEntries(
    UTM_KEYS.map((key) => [key, text(utmRecord[key], 120) || null]),
  ) as Pick<ValidatedSorteoEntry, (typeof UTM_KEYS)[number]>;

  return {
    data: {
      nombre,
      whatsapp,
      whatsapp_digits: whatsappDigits,
      instagram,
      ...utm,
    },
    error: null,
  };
}
