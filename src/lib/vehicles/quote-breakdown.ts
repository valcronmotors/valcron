import { formatDecimal } from "@/lib/money";

/**
 * Desglose de cotización de importación guardado en la descripción pública
 * del vehículo (vehicles.description). No hay un campo estructurado para el
 * total puesto en RD: la plantilla de cotización lo escribe como texto, en
 * tres formatos históricos que conviven en el catálogo:
 *
 *  A) «Desglose estimado de inversión: / Precio de compra estimado (Buy It
 *     Now): US$10,003 / … / Costo total estimado puesto en RD: US$16,626»
 *  B) «COTIZACIÓN ESTIMADA (TOTAL PUESTO EN RD): • Costo del vehículo: $400
 *     • … / TOTAL ESTIMADO: $14,682»
 *  C) «DESGLOSE DE COSTOS / • Costo del vehículo: $26,500.00 USD / … /
 *     TOTAL ESTIMADO: $38,425.00 USD»
 *
 * Este parser extrae las líneas «Etiqueta: $monto» y SOLO devuelve el
 * desglose cuando encuentra la línea de TOTAL y, si están todos los
 * componentes de costo, su suma cuadra con ese total (tolerancia pequeña
 * por redondeos). Si algo no cuadra, devuelve null y la interfaz cae al
 * precio de subasta de siempre: nunca se muestra un total dudoso.
 */

export interface QuoteBreakdownLine {
  key: "purchase" | "repair" | "tow" | "titleFee" | "freight" | "taxes" | "management" | "other";
  label: string;
  amountUsd: number;
}

export interface QuoteBreakdown {
  lines: QuoteBreakdownLine[];
  totalUsd: number;
  /** Costo del vehículo según el propio desglose (la «puja actual» coherente
   *  con la cotización impresa; el precio público suelto puede diferir). */
  purchaseUsd: number | null;
  marketUsd: number | null;
  benefitUsd: number | null;
}

const LINE_ORDER: QuoteBreakdownLine["key"][] = [
  "purchase",
  "repair",
  "tow",
  "titleFee",
  "freight",
  "taxes",
  "management",
  "other",
];

const CANONICAL_LABELS: Record<QuoteBreakdownLine["key"], string> = {
  purchase: "Costo del vehículo",
  repair: "Reparación estimada",
  tow: "Grúa estimada",
  titleFee: "Cambio de título",
  freight: "Flete marítimo",
  taxes: "Impuestos y placa",
  management: "Gestión de importación",
  other: "Otros costos",
};

function normalizeLabel(label: string) {
  return label
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function classifyLabel(rawLabel: string): QuoteBreakdownLine["key"] | "total" | "market" | "benefit" | null {
  const label = normalizeLabel(rawLabel);
  if (label.includes("costo total estimado puesto en rd") || label === "total estimado") {
    return "total";
  }
  if (label.includes("mercado")) return "market";
  if (label.includes("beneficio")) return "benefit";
  if (label.startsWith("costo del vehiculo") || label.startsWith("precio de compra")) return "purchase";
  if (label.startsWith("reparacion")) return "repair";
  if (label.startsWith("grua")) return "tow";
  if (label.startsWith("cambio de titulo") || label.startsWith("titulo")) return "titleFee";
  if (label.startsWith("flete")) return "freight";
  if (label.startsWith("impuestos")) return "taxes";
  if (label.startsWith("gestion")) return "management";
  return null;
}

const AMOUNT_RE = /^(.{2,70}?):\s*(?:US)?\$\s*([\d,]+(?:\.\d{1,2})?)\s*(?:USD)?\s*\.?$/;

function parseAmount(raw: string): number | null {
  const amount = Number(raw.replace(/,/g, ""));
  return Number.isFinite(amount) && amount >= 0 && amount < 1e9 ? amount : null;
}

export function parseQuoteBreakdown(
  description: string | null | undefined,
): QuoteBreakdown | null {
  const text = (description ?? "").trim();
  if (!text) return null;

  const found = new Map<QuoteBreakdownLine["key"], number>();
  let total: number | null = null;
  let market: number | null = null;
  let benefit: number | null = null;

  // Las líneas vienen separadas por saltos de línea y/o viñetas «•», a veces
  // con emojis al inicio (📈/💰) que se descartan antes de clasificar.
  for (const rawSegment of text.split(/[\n•]+/)) {
    const segment = rawSegment.replace(/^[^\p{L}\p{N}]+/u, "").trim();
    const match = segment.match(AMOUNT_RE);
    if (!match) continue;
    const kind = classifyLabel(match[1]);
    if (!kind) continue;
    const amount = parseAmount(match[2]);
    if (amount == null) continue;
    if (kind === "total") total = amount;
    else if (kind === "market") market = amount;
    else if (kind === "benefit") benefit = amount;
    else if (!found.has(kind)) found.set(kind, amount);
  }

  if (total == null || total <= 0) return null;

  // Verificación de cuadre: si están los seis componentes clásicos, su suma
  // (más gestión si aparece) debe igualar el total impreso.
  const coreKeys: QuoteBreakdownLine["key"][] = [
    "purchase",
    "repair",
    "tow",
    "titleFee",
    "freight",
    "taxes",
  ];
  if (coreKeys.every((key) => found.has(key))) {
    const sum =
      coreKeys.reduce((acc, key) => acc + (found.get(key) ?? 0), 0) +
      (found.get("management") ?? 0);
    const tolerance = Math.max(2, total * 0.005);
    if (Math.abs(sum - total) > tolerance) return null;
  }

  const lines = LINE_ORDER.filter((key) => found.has(key)).map((key) => ({
    key,
    label: CANONICAL_LABELS[key],
    amountUsd: found.get(key) as number,
  }));

  return {
    lines,
    totalUsd: total,
    purchaseUsd: found.get("purchase") ?? null,
    marketUsd: market,
    benefitUsd: benefit,
  };
}

/** «US$16,626» con el mismo formato de los demás precios públicos. */
export function formatQuoteUsd(amount: number) {
  return `US$${formatDecimal(amount, amount % 1 ? 2 : 0)}`;
}
