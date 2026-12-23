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

export function parseSaleDate(raw: string | null | undefined): Date | null {
  if (!raw) return null;
  const parsed = new Date(raw);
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

  return {
    date,
    label: past ? `Cerró el ${DAY_MONTH.format(date)}` : `Disponible hasta ${when} · ${time}`,
    urgent,
    past,
  };
}
