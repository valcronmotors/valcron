/**
 * Fecha de subasta pública (Fase 1, Función 3 del plan 2026-12-17):
 * formatea la fecha del lote con urgencia cuando faltan menos de 72 horas.
 * Las fechas de Copart/IAAI se interpretan en hora del Este (America/New_York),
 * la misma hora de RD en invierno.
 */

export type SaleDateInfo = {
  date: Date;
  /** «Se subasta el viernes · 3:00 PM» / «Se subasta hoy · 3:00 PM». */
  label: string;
  /** Menos de 72 horas para la subasta (y aún no ocurrió). */
  urgent: boolean;
  past: boolean;
};

const WEEKDAY = new Intl.DateTimeFormat("es-DO", {
  weekday: "long",
  timeZone: "America/New_York",
});
const DAY_MONTH = new Intl.DateTimeFormat("es-DO", {
  day: "numeric",
  month: "long",
  timeZone: "America/New_York",
});
const TIME = new Intl.DateTimeFormat("es-DO", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "America/New_York",
});
const DAY_KEY = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "America/New_York",
});

const DATE_ONLY_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Minutos que hay que sumar a un instante UTC para obtener la hora de
 *  pared de Nueva York en ese instante (p. ej. -300 en EST, -240 en EDT). */
function nyOffsetMinutes(instant: Date): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(instant);
  const get = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);
  const asUtc = Date.UTC(
    get("year"),
    get("month") - 1,
    get("day"),
    get("hour"),
    get("minute"),
    get("second"),
  );
  return Math.round((asUtc - instant.getTime()) / 60000);
}

/**
 * Combina la fecha de subasta («2026-12-28») con la hora guardada en los
 * metadatos («10:00 AM EST») en un instante ISO exacto en hora de Nueva
 * York. Sin hora válida devuelve la fecha tal cual (saleDateInfo la trata
 * como «solo fecha»). Si la fecha ya trae hora, se devuelve sin tocar.
 */
export function composeSaleDateTime(
  date: string | null | undefined,
  time: string | null | undefined,
): string | null {
  if (!date) return null;
  const day = date.trim();
  if (!DATE_ONLY_RE.test(day)) return day;
  // Formatos reales guardados: «10:00 AM EST», «1:00 PM EST» y también
  // 24 horas sin AM/PM: «14:00 EST», «21:00 EST».
  const match = time?.match(/(\d{1,2}):(\d{2})(?:\s*([AaPp])\s*\.?\s*[Mm])?/);
  if (!match) return day;
  let hours = Number(match[1]);
  if (match[3]) {
    hours %= 12;
    if (match[3].toUpperCase() === "P") hours += 12;
  } else if (hours > 23) {
    return day;
  }
  const [year, month, dayOfMonth] = day.split("-").map(Number);
  const probe = new Date(Date.UTC(year, month - 1, dayOfMonth, 12, 0, 0));
  const offset = nyOffsetMinutes(probe);
  const utcMs =
    Date.UTC(year, month - 1, dayOfMonth, hours, Number(match[2])) -
    offset * 60000;
  return new Date(utcMs).toISOString();
}

export function parseSaleDate(raw: string | null | undefined): Date | null {
  if (!raw) return null;
  const value = raw.trim();
  if (DATE_ONLY_RE.test(value)) {
    // Solo fecha: el día de la venta en Nueva York — se interpreta como el
    // FIN de ese día, para que la venta de hoy no se lea «ya pasó» desde
    // la medianoche UTC (defecto corregido el 2026-12-23: las tarjetas
    // mostraban «el domingo · 7:00 p. m.» y ocultaban las ventas de hoy).
    const [year, month, dayOfMonth] = value.split("-").map(Number);
    const probe = new Date(Date.UTC(year, month - 1, dayOfMonth, 12, 0, 0));
    const offset = nyOffsetMinutes(probe);
    const utcMs =
      Date.UTC(year, month - 1, dayOfMonth, 23, 59, 59) - offset * 60000;
    return new Date(utcMs);
  }
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function saleDateInfo(
  raw: string | null | undefined,
  now: Date = new Date(),
): SaleDateInfo | null {
  const date = parseSaleDate(raw);
  if (!date) return null;

  const diffMs = date.getTime() - now.getTime();
  const past = diffMs < 0;
  const urgent = !past && diffMs < 72 * 60 * 60 * 1000;
  const time = TIME.format(date).replace(/\s+/g, " ");

  const todayKey = DAY_KEY.format(now);
  const saleKey = DAY_KEY.format(date);
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const tomorrowKey = DAY_KEY.format(tomorrow);

  let when: string;
  if (saleKey === todayKey) {
    when = "hoy";
  } else if (saleKey === tomorrowKey) {
    when = "mañana";
  } else {
    const days = Math.round(diffMs / (24 * 60 * 60 * 1000));
    when =
      !past && days <= 7
        ? `el ${WEEKDAY.format(date)}`
        : `el ${DAY_MONTH.format(date)}`;
  }

  const dateOnly = typeof raw === "string" && DATE_ONLY_RE.test(raw.trim());

  return {
    date,
    label: past
      ? `Cerró el ${DAY_MONTH.format(date)}`
      : dateOnly
        ? `Disponible hasta ${when}`
        : `Disponible hasta ${when} · ${time}`,
    urgent,
    past,
  };
}
