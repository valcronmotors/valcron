import type { PublicVehicle } from "@/lib/public-catalog";
import { parseQuoteBreakdown } from "@/lib/vehicles/quote-breakdown";

export const PRICE_RANGES = [
  { value: "", label: "Cualquier precio", min: 0, max: 0 },
  { value: "0-15000", label: "Hasta $15,000", min: 0, max: 15000 },
  { value: "15000-25000", label: "$15,000 – $25,000", min: 15000, max: 25000 },
  { value: "25000-40000", label: "$25,000 – $40,000", min: 25000, max: 40000 },
  { value: "40000", label: "$40,000 o más", min: 40000, max: 0 },
] as const;

const ECO_PATTERN =
  /\b(hybrid|h[ií]brido|phev|plug-?in|el[eé]ctric[oa]|ev\b|prius|ioniq|bolt|leaf|model [3syx]|id\.?\s?4|mach-?e)\b/i;

export function isEcoVehicle(
  vehicle: Pick<PublicVehicle, "marca" | "modelo" | "trim" | "make" | "model">,
) {
  return ECO_PATTERN.test(
    `${vehicle.make || vehicle.marca} ${vehicle.model || vehicle.modelo} ${vehicle.trim ?? ""}`,
  );
}

export function catalogMake(vehicle: PublicVehicle) {
  return (vehicle.make || vehicle.marca || "").trim();
}

export function catalogModel(vehicle: PublicVehicle) {
  return (vehicle.model || vehicle.modelo || "").trim();
}

export function catalogYear(vehicle: PublicVehicle) {
  return Number(vehicle.year || vehicle.ano || 0);
}

export function catalogUsdPrice(vehicle: PublicVehicle) {
  if (
    !vehicle.pricing?.priceVisible ||
    vehicle.pricing.publicPriceMode === "contact"
  ) {
    return 0;
  }
  return Number(vehicle.pricing?.usdPrice ?? vehicle.precioVentaUsd ?? 0);
}

export function uniqueMarcas(vehicles: PublicVehicle[]) {
  return [...new Set(vehicles.map(catalogMake).filter(Boolean))].sort();
}

export function uniqueModelos(vehicles: PublicVehicle[], marca?: string) {
  return [
    ...new Set(
      vehicles
        .filter((vehicle) => !marca || catalogMake(vehicle) === marca)
        .map((vehicle) => catalogModel(vehicle).toUpperCase())
        .filter(Boolean),
    ),
  ].sort();
}

export function uniqueAnos(vehicles: PublicVehicle[]) {
  return [
    ...new Set(vehicles.map(catalogYear).filter((year) => year > 0)),
  ].sort((a, b) => b - a);
}

/* ------------------------------------------------------------------ */
/* Clasificadores del catálogo (Fases 1 y 3 de la transformación        */
/* 2026-12-22). Los vehículos manuales no traen bodyType/titleType/     */
/* primaryDamage estructurados: el tipo se infiere del modelo, el       */
/* título se lee del campo o de la línea «Título:» de la descripción    */
/* (la plantilla de cotización), y el daño solo se usa si el dato       */
/* estructurado existe — nunca se inventa.                              */
/* ------------------------------------------------------------------ */

function normalizedModelToken(vehicle: PublicVehicle) {
  return catalogModel(vehicle)
    .toUpperCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^A-Z0-9]/g, "");
}

const PICKUP_TOKENS = [
  "SILVERADO", "SIERRA", "COLORADO", "CANYON", "F150", "F250", "F350",
  "SUPERDUTY", "RANGER", "MAVERICK", "TUNDRA", "TACOMA", "GLADIATOR",
  "FRONTIER", "TITAN", "RIDGELINE", "RAM1500", "RAM2500", "DAKOTA",
];
const SEDAN_TOKENS = [
  "CIVIC", "ACCORD", "COROLLA", "CAMRY", "FORTE", "K4", "K5", "RIO",
  "ELANTRA", "SONATA", "ACCENT", "MAZDA3", "MAZDA6", "SENTRA", "VERSA",
  "ALTIMA", "MAXIMA", "MIRAGE", "MALIBU", "JETTA", "PASSAT", "ARTEON",
  "CLA", "A3", "A4",
];
const SUV_TOKENS = [
  "CRV", "PILOT", "HRV", "PASSPORT", "RAV4", "HIGHLANDER",
  "GRANDHIGHLANDER", "COROLLACROSS", "4RUNNER", "LANDCRUISER", "SEQUOIA",
  "VENZA", "SPORTAGE", "SORENTO", "SELTOS", "TELLURIDE", "TUCSON",
  "SANTAFE", "KONA", "PALISADE", "CX5", "CX9", "CX50", "CX30", "CX90",
  "CX70", "TRAVERSE", "TAHOE", "SUBURBAN", "BLAZER", "TRAILBLAZER",
  "BRONCO", "EXPLORER", "EDGE", "ESCAPE", "EXPEDITION", "GLA", "GLB",
  "GLC", "GLE", "GLS", "X1", "X2", "X3", "X4", "X5", "X6", "X7", "RDX",
  "MDX", "ZDX", "ADX", "WRANGLER", "GRANDCHEROKEE", "CHEROKEE", "COMPASS",
  "RENEGADE", "Q3", "Q5", "Q7", "Q8", "DURANGO", "ENCORE", "ENVISION",
  "ENCLAVE", "ROGUE", "MURANO", "PATHFINDER", "ARMADA", "KICKS",
  "OUTLANDER", "ECLIPSECROSS", "CROSSTREK", "FORESTER", "OUTBACK",
  "ASCENT", "ATLAS", "TIGUAN", "TAOS", "XC40", "XC60", "XC90", "ESCALADE",
  "YUKON", "ACADIA", "TERRAIN",
];

function tokenHit(token: string, tokens: string[]) {
  return tokens.some((candidate) => token.startsWith(candidate));
}

export type VehicleCategory = "suv" | "pickup" | "sedan" | "otro";

export function vehicleCategory(vehicle: PublicVehicle): VehicleCategory {
  const body = (vehicle.bodyType ?? "").toLowerCase();
  if (/pickup|truck|camioneta/.test(body)) return "pickup";
  if (/suv|crossover|utility/.test(body)) return "suv";
  if (/sedan|sedán/.test(body)) return "sedan";
  const token = normalizedModelToken(vehicle);
  if (!token) return "otro";
  if (tokenHit(token, PICKUP_TOKENS)) return "pickup";
  if (tokenHit(token, SUV_TOKENS)) return "suv";
  if (tokenHit(token, SEDAN_TOKENS)) return "sedan";
  return "otro";
}

const HYBRID_PATTERN = /\b(hybrid|h[ií]brido|phev|plug-?in)\b/i;

export function isHybridVehicle(
  vehicle: Pick<PublicVehicle, "modelo" | "model" | "trim" | "fuelType">,
) {
  return HYBRID_PATTERN.test(
    `${vehicle.model || vehicle.modelo} ${vehicle.trim ?? ""} ${vehicle.fuelType ?? ""}`,
  );
}

export type TitleBucket = "clean" | "salvage" | "rebuilt";

function classifyTitleText(raw: string): TitleBucket | null {
  const text = raw
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
  if (/salvage/.test(text)) return "salvage";
  if (/rebuilt|reconstruid/.test(text)) return "rebuilt";
  if (/limpio|clean/.test(text)) return "clean";
  return null;
}

/**
 * Título del vehículo: primero el campo estructurado; si no está (vehículos
 * cargados a mano), la línea «Título: …» de la plantilla de cotización en la
 * descripción. Null si no se puede saber — la interfaz no muestra el filtro
 * ni el sello para ese vehículo.
 */
export function vehicleTitleBucket(vehicle: PublicVehicle): TitleBucket | null {
  const fromField = classifyTitleText(vehicle.titleType ?? "");
  if (fromField) return fromField;
  const match = (vehicle.description ?? "").match(/t[ií]tulo:\s*([^\n•]+)/i);
  if (match) return classifyTitleText(match[1]);
  return null;
}

export function uniqueTitulos(vehicles: PublicVehicle[]) {
  return [...new Set(vehicles.map(vehicleTitleBucket).filter(Boolean))] as TitleBucket[];
}

/** Daño estructurado tal como viene del origen; null si el dato no existe. */
export function vehicleDamage(vehicle: PublicVehicle) {
  const damage = (vehicle.primaryDamage || vehicle.secondaryDamage || "").trim();
  return damage || null;
}

export function uniqueDanos(vehicles: PublicVehicle[]) {
  return [...new Set(vehicles.map(vehicleDamage).filter(Boolean))] as string[];
}

/** Total puesto en RD en US$ según el desglose de la descripción. */
export function vehicleTotalUsd(vehicle: PublicVehicle) {
  return parseQuoteBreakdown(vehicle.description)?.totalUsd ?? null;
}

/** Beneficio estimado en US$ según el desglose de la descripción. */
export function vehicleBenefitUsd(vehicle: PublicVehicle) {
  return parseQuoteBreakdown(vehicle.description)?.benefitUsd ?? null;
}

/** Total puesto en RD en RD$ (total US$ × tasa del propio vehículo). */
export function vehicleTotalDop(vehicle: PublicVehicle) {
  const totalUsd = vehicleTotalUsd(vehicle);
  if (totalUsd == null) return null;
  const rate = vehicle.pricing?.exchangeRate || vehicle.tasaUsdDop || 0;
  if (!rate) return null;
  return Math.round(totalUsd * rate);
}

export function parsePriceRange(value: string | null | undefined) {
  const range = PRICE_RANGES.find((item) => item.value === (value ?? ""));
  return {
    precioMin:
      range && range.min > 0
        ? String(range.min)
        : value === "0-15000"
          ? "0"
          : "",
    precioMax: range && range.max > 0 ? String(range.max) : "",
  };
}

export function inventorySearchHref(filters: {
  marca?: string;
  modelo?: string;
  ano?: string;
  listing?: string;
  price?: string;
  tipo?: string;
}) {
  const params = new URLSearchParams();
  if (filters.marca) {
    params.set("marca", filters.marca);
  }
  if (filters.modelo) {
    params.set("modelo", filters.modelo);
  }
  if (filters.ano) {
    params.set("ano", filters.ano);
  }
  if (filters.listing) {
    params.set("listing", filters.listing);
  }
  if (filters.tipo) {
    params.set("tipo", filters.tipo);
  }
  const range = parsePriceRange(filters.price);
  if (filters.price === "0-15000") {
    params.set("precioMax", "15000");
  } else {
    if (range.precioMin) {
      params.set("precioMin", range.precioMin);
    }
    if (range.precioMax) {
      params.set("precioMax", range.precioMax);
    }
  }
  const query = params.toString();
  return query ? `/vehiculos?${query}` : "/vehiculos";
}

export function monthlyPayment(
  principal: number,
  months: number,
  annualRate = 0.16,
) {
  if (principal <= 0 || months <= 0) {
    return 0;
  }
  if (annualRate === 0) {
    return principal / months;
  }
  const monthlyRate = annualRate / 12;
  return (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
}

export type CatalogFilterState = {
  listing: string;
  marca: string;
  modelo: string;
  ano: string;
  precioMin: string;
  precioMax: string;
  search: string;
  tipo?: string;
  titulo?: string;
  dano?: string;
  totalMin?: string;
  totalMax?: string;
};

export function catalogQueryString(filters: CatalogFilterState) {
  const params = new URLSearchParams();
  if (filters.search) params.set("q", filters.search);
  if (filters.listing) params.set("listing", filters.listing);
  if (filters.marca) params.set("marca", filters.marca);
  if (filters.modelo) params.set("modelo", filters.modelo);
  if (filters.ano) params.set("ano", filters.ano);
  if (filters.precioMin) params.set("precioMin", filters.precioMin);
  if (filters.precioMax) params.set("precioMax", filters.precioMax);
  if (filters.tipo) params.set("tipo", filters.tipo);
  if (filters.titulo) params.set("titulo", filters.titulo);
  if (filters.dano) params.set("dano", filters.dano);
  if (filters.totalMin) params.set("totalMin", filters.totalMin);
  if (filters.totalMax) params.set("totalMax", filters.totalMax);
  return params.toString();
}

export function matchesTipo(vehicle: PublicVehicle, tipo: string) {
  if (!tipo) return true;
  if (tipo === "hibridos") return isHybridVehicle(vehicle);
  return vehicleCategory(vehicle) === tipo;
}

export function filterCatalogVehicles(
  vehicles: PublicVehicle[],
  filters: CatalogFilterState,
  sort = "recent",
) {
  const needle = filters.search.trim().toLowerCase();
  const minUsd = Number(filters.precioMin);
  const maxUsd = Number(filters.precioMax);
  const minTotalDop = Number(filters.totalMin);
  const maxTotalDop = Number(filters.totalMax);

  const rows = vehicles.filter((vehicle) => {
    if (filters.listing === "dealer" && vehicle.listingKind !== "dealer")
      return false;
    if (filters.listing === "auction" && vehicle.listingKind !== "auction")
      return false;
    if (filters.marca && catalogMake(vehicle) !== filters.marca) return false;
    if (
      filters.modelo &&
      catalogModel(vehicle).toUpperCase() !==
        filters.modelo.trim().toUpperCase()
    )
      return false;
    if (filters.ano && String(catalogYear(vehicle)) !== filters.ano)
      return false;
    const usdPrice = catalogUsdPrice(vehicle);
    if (Number.isFinite(minUsd) && minUsd > 0 && usdPrice < minUsd)
      return false;
    if (Number.isFinite(maxUsd) && maxUsd > 0 && usdPrice > maxUsd)
      return false;
    if (filters.tipo && !matchesTipo(vehicle, filters.tipo)) return false;
    if (
      filters.titulo &&
      vehicleTitleBucket(vehicle) !== filters.titulo
    )
      return false;
    if (filters.dano && vehicleDamage(vehicle) !== filters.dano) return false;
    if (
      (Number.isFinite(minTotalDop) && minTotalDop > 0) ||
      (Number.isFinite(maxTotalDop) && maxTotalDop > 0)
    ) {
      const totalDop = vehicleTotalDop(vehicle);
      if (totalDop == null) return false;
      if (Number.isFinite(minTotalDop) && minTotalDop > 0 && totalDop < minTotalDop)
        return false;
      if (Number.isFinite(maxTotalDop) && maxTotalDop > 0 && totalDop > maxTotalDop)
        return false;
    }
    if (!needle) return true;
    return [
      catalogMake(vehicle),
      catalogModel(vehicle),
      vehicle.trim ?? "",
      vehicle.vin ?? "",
      String(catalogYear(vehicle)),
    ]
      .join(" ")
      .toLowerCase()
      .includes(needle);
  });

  return [...rows].sort((a, b) => {
    if (sort === "price-asc") return catalogUsdPrice(a) - catalogUsdPrice(b);
    if (sort === "price-desc") return catalogUsdPrice(b) - catalogUsdPrice(a);
    if (sort === "year") return catalogYear(b) - catalogYear(a);
    if (sort === "benefit") {
      const benefitA = vehicleBenefitUsd(a) ?? Number.NEGATIVE_INFINITY;
      const benefitB = vehicleBenefitUsd(b) ?? Number.NEGATIVE_INFINITY;
      return benefitB - benefitA;
    }
    if (sort === "sale") {
      const saleA = a.auction?.saleDate ? new Date(a.auction.saleDate).getTime() : Number.POSITIVE_INFINITY;
      const saleB = b.auction?.saleDate ? new Date(b.auction.saleDate).getTime() : Number.POSITIVE_INFINITY;
      return saleA - saleB;
    }
    if (sort === "total-asc" || sort === "total-desc") {
      const totalA = vehicleTotalUsd(a) ?? Number.POSITIVE_INFINITY;
      const totalB = vehicleTotalUsd(b) ?? Number.POSITIVE_INFINITY;
      return sort === "total-asc" ? totalA - totalB : totalB - totalA;
    }
    return 0;
  });
}
