import { importCostConfig } from "@/lib/import-cost-config";

/**
 * Tasa USD→DOP por defecto de TODO el sitio (calculadora de importación,
 * simulador de financiamiento y formularios). Fuente única de verdad:
 * `importCostConfig.defaults.fx` en `@/lib/import-cost-config`.
 */
export const DEFAULT_TASA_USD_DOP = importCostConfig.defaults.fx;
