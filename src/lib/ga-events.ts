declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Eventos personalizados para GA4 (no-op si gtag aún no cargó). */
export function trackGaEvent(name: string, params?: Record<string, unknown>) {
  if (typeof window !== "undefined") {
    window.gtag?.("event", name, params ?? {});
  }
}
