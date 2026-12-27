import { adminOrigin } from "@/lib/hosts";

export const SITE = {
  name: "Valcron Motors Group, SRL",
  companyName: "Valcron Motors Group, SRL",
  shortName: "Valcron Motors",
  brand: "valcronMotors",
  legalName: "Valcron Motors Group, SRL",
  url: "https://valcronmotors.com",
  tagline: "Más opciones. Más cerca de ti.",
  seoTitle:
    "Dealer en Santo Domingo Este | Vehículos en venta | Valcron Motors",
  heroEyebrow: "Valcron Motors Group",
  heroTitle: "Más opciones. Más cerca de ti.",
  heroSubtitle:
    "Vehículos en venta en Santo Domingo Este, búsqueda personalizada y orientación con bancos locales. Encuentra tu próximo vehículo con Valcron Motors.",
  valueProposition:
    "Valcron Motors en Santo Domingo Este: cada vehículo de importación se evalúa uno por uno — fotos, daño, grúa real, impuestos y mercado — y solo se publican los que dejan un beneficio real para el cliente.",
  address: {
    street: "Av Principal 20",
    streetAddress: "Av Principal 20",
    sector: "Av Principal 20",
    city: "Santo Domingo Este",
    country: "República Dominicana",
    countryCode: "DO",
    full: "Av Principal 20, Santo Domingo Este, República Dominicana",
  },
  /** Public contact is WhatsApp-only. Office landline is not published on the website. */
  whatsapp: "(829) 321-1271",
  whatsappInternational: "+18293211271",
  whatsappDigits: "18293211271",
  whatsappDisplay: "(829) 321-1271",
  whatsappUrl: "https://wa.me/18293211271",
  supercarrosDealerUrl: "https://www.supercarros.com/Dealers/valcronmotorsgroup/",
  instagramUrl: "https://www.instagram.com/valcronmotorsgroup",
  instagramHandle: "@valcronmotorsgroup",
  facebookUrl:
    "https://www.facebook.com/people/Valcron-Motors-Group/61584457784163/",
  tiktokUrl: "https://www.tiktok.com/@valcronmotorsgroup",
  facebookDisplay: "Valcron Motors Group",
  newsletterEnabled: false,
  defaultWhatsappMessage:
    "Hola, quiero información sobre un vehículo con Valcron Motors.",
  maps: {
    query:
      "Valcron Motors Group, Av Principal 20, Santo Domingo Este, República Dominicana",
    embedTitle: "Ubicación de Valcron Motors Group en Santo Domingo Este",
    embedSrc:
      "https://maps.google.com/maps?hl=es&q=Valcron%20Motors%20Group%2C%20Av%20Principal%2020%2C%20Santo%20Domingo%20Este%2C%20Rep%C3%BAblica%20Dominicana&z=16&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Valcron%20Motors%20Group%2C%20Av%20Principal%2020%2C%20Santo%20Domingo%20Este%2C%20Rep%C3%BAblica%20Dominicana",
  },
  mapEmbedSrc:
    "https://maps.google.com/maps?hl=es&q=Valcron%20Motors%20Group%2C%20Av%20Principal%2020%2C%20Santo%20Domingo%20Este%2C%20Rep%C3%BAblica%20Dominicana&z=16&output=embed",
} as const;

export const companyConfig = SITE;

/** Customer-intent primary navigation (V6). */
export const PUBLIC_NAV_PRIMARY = [
  { href: "/", label: "Inicio" },
  { href: "/comprar", label: "Comprar" },
  { href: "/financiamiento", label: "Financiamiento" },
  { href: "/vehiculos", label: "Vehículos" },
  { href: "/servicios", label: "Servicios" },
  { href: "/nosotros", label: "Nosotros" },
] as const;

export const PUBLIC_NAV_CONTACT = {
  href: "/contacto",
  label: "Contacto",
} as const;

export const PUBLIC_NAV = [...PUBLIC_NAV_PRIMARY, PUBLIC_NAV_CONTACT] as const;

export const RESOURCE_NAV = [
  { href: "/blog", label: "Blog" },
  { href: "/guias", label: "Guías" },
  { href: "/calculadoras", label: "Calculadoras" },
  { href: "/preguntas-frecuentes", label: "Preguntas frecuentes" },
] as const;

export const MOBILE_NAV = [
  ...PUBLIC_NAV_PRIMARY,
  ...RESOURCE_NAV,
  PUBLIC_NAV_CONTACT,
] as const;

export type MegaNavLink = { href: string; label: string };
export type MegaNavColumn = { title: string; links: readonly MegaNavLink[] };
export type MegaNavItem = {
  id: string;
  label: string;
  href: string;
  columns: readonly MegaNavColumn[];
};

/**
 * V20 mega menus — simplified customer journeys.
 * All hrefs map to existing public routes (no dead links).
 */
export const MEGA_NAV: readonly MegaNavItem[] = [
  {
    id: "vehiculos",
    label: "Vehículos",
    href: "/vehiculos",
    columns: [
      {
        title: "Catálogos",
        links: [
          { href: "/vehiculos", label: "Vehículos en EE. UU." },
          { href: "/calculadoras/importacion", label: "Calculadora de importación" },
        ],
      },
    ],
  },
  {
    id: "comprar",
    label: "Comprar",
    href: "/comprar",
    columns: [
      {
        title: "Compra",
        links: [
          { href: "/solicitar-vehiculo", label: "Solicitar vehículo" },
          { href: "/comprar", label: "Cómo comprar" },
          { href: "/financiamiento", label: "Financiamiento" },
          { href: "/contacto?asunto=trade-in", label: "Parte de pago" },
        ],
      },
    ],
  },
  {
    id: "servicios",
    label: "Servicios",
    href: "/servicios",
    columns: [
      {
        title: "Servicios Valcron",
        links: [
          { href: "/importacion", label: "Importación" },
          { href: "/dealers", label: "Para dealers" },
          { href: "/importacion-china-japon", label: "Importación China y Japón" },
          { href: "/servicios", label: "Ver servicios" },
        ],
      },
    ],
  },
  {
    id: "recursos",
    label: "Recursos",
    href: "/guias",
    columns: [
      {
        title: "Aprende y calcula",
        links: [
          { href: "/calculadoras", label: "Calculadoras" },
          { href: "/guias", label: "Guías" },
          { href: "/guias/importacion-por-encargo", label: "Guía de importación por encargo" },
          { href: "/guias/hibridos-ley-103-13", label: "Híbridos y Ley 103-13" },
          { href: "/blog", label: "Blog" },
          { href: "/preguntas-frecuentes", label: "Preguntas frecuentes" },
        ],
      },
    ],
  },
];

/** Direct header links (no mega panel) — OEM-style secondary destinations. */
export const HEADER_DIRECT_LINKS = [
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
] as const;

/**
 * Simplified main header menu (Gabriel, 2026-12-21): only the essentials.
 * The logo covers home; «Guías» lives in the footer. The calculator item
 * points straight at the import calculator.
 */
export const MAIN_NAV = [
  { href: "/vehiculos", label: "Vehículos" },
  { href: "/como-funciona", label: "Cómo funciona" },
  { href: "/calculadoras/importacion", label: "Calculadora" },
  { href: "/dealers", label: "Para dealers" },
  { href: "/contacto", label: "Contacto" },
] as const;

/** Generic quote message used by the header WhatsApp CTA (same as the home hero). */
export const HEADER_WHATSAPP_MESSAGE =
  "Hola Valcron, quiero cotizar la importación de un vehículo.";

export const FOOTER_INVENTORY = [
  { href: "/vehiculos", label: "Vehículos para importar" },
  { href: "/solicitar-vehiculo", label: "Solicitar vehículo" },
  { href: "/comprar", label: "Cómo comprar" },
] as const;

export const FOOTER_SERVICES = [
  { href: "/vehiculos", label: "Importación de vehículos" },
  { href: "/contacto", label: "Búsqueda personalizada" },
  { href: "/financiamiento", label: "Financiamiento" },
  { href: "/vehiculos", label: "Vehículos en EE. UU." },
  { href: "/importacion", label: "Importación" },
  { href: "/dealers", label: "Para dealers" },
  { href: "/importacion-china-japon", label: "Importación China y Japón" },
  { href: "/contacto?asunto=trade-in", label: "Trade-in" },
] as const;

export const FOOTER_CONTACT = [
  { href: "/contacto", label: "Visítanos" },
  { href: SITE.whatsappUrl, label: "WhatsApp" },
  { href: "/contacto", label: "Escribirnos" },
] as const;

export const FOOTER_RESOURCES = [
  { href: "/blog", label: "Blog" },
  { href: "/guias", label: "Guías" },
  { href: "/guias/importacion-por-encargo", label: "Guía de importación por encargo" },
  { href: "/guias/hibridos-ley-103-13", label: "Híbridos y Ley 103-13" },
  { href: "/calculadoras", label: "Calculadoras" },
  { href: "/preguntas-frecuentes", label: "Preguntas frecuentes" },
] as const;

export const FOOTER_COMPANY = [
  { href: "/nosotros", label: "Nosotros" },
  { href: "/comprar", label: "Cómo comprar" },
  { href: "/contacto", label: "Contacto" },
] as const;

export const FOOTER_EXPLORE = [
  { href: "/", label: "Inicio" },
  { href: "/vehiculos", label: "Vehículos" },
  { href: "/financiamiento", label: "Financiamiento" },
] as const;

export const FOOTER_NAV = [
  ...FOOTER_EXPLORE,
  ...FOOTER_COMPANY,
  { href: "/blog", label: "Blog" },
  { href: "/guias", label: "Guías" },
] as const;

export const LEGAL_NAV = [
  { href: "/privacidad", label: "Privacidad" },
  { href: "/terminos", label: "Términos" },
  { href: "/cookies", label: "Cookies" },
] as const;

export const PUBLIC_PATHS = [
  "/",
  "/login",
  "/catalogo",
  "/inventario",
  "/importacion",
  "/importacion-china-japon",
  "/importar",
  "/dealers",
  "/vehiculos",
  "/servicios",
  "/financiamiento",
  "/contacto",
  "/blog",
  "/guias",
  "/nosotros",
  "/comprar",
  "/politicas",
  "/terminos",
  "/privacidad",
  "/cookies",
  "/como-funciona",
  "/seguimiento",
  "/sorteo",
  "/favoritos",
  "/solicitar-vehiculo",
  "/preguntas-frecuentes",
  "/calculadoras",
  "/mapa-del-sitio",
  "/robots.txt",
  "/sitemap.xml",
  "/api/public",
  "/vehiculos",
  "/repuestos",
  "/crm",
] as const;

const ADMIN_UNAUTH_PATHS = ["/login", "/api/public"] as const;

export function isPublicPath(pathname: string) {
  if (
    pathname === "/" ||
    pathname === "/ads.txt" ||
    pathname.startsWith("/_next")
  ) {
    return true;
  }

  return PUBLIC_PATHS.some(
    (path) =>
      path !== "/" && (pathname === path || pathname.startsWith(`${path}/`)),
  );
}

export function usesMarketingChrome(pathname: string) {
  if (
    pathname === "/login" ||
    pathname.startsWith("/login/") ||
    pathname.startsWith("/api/")
  ) {
    return false;
  }

  return isPublicPath(pathname);
}

export function isAdminPublicPath(pathname: string) {
  return ADMIN_UNAUTH_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
}

export function safeNextPath(value: string | null | undefined) {
  if (
    !value ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.startsWith("/login") ||
    value.includes("://") ||
    value.includes("\\")
  ) {
    return "/admin";
  }

  return value;
}

export function adminEntryHref() {
  if (process.env.NODE_ENV === "production") {
    return adminOrigin();
  }

  return "/login";
}

/** @deprecated Public site uses WhatsApp only — prefer whatsappHref(). */
export function officeTelHref() {
  return whatsappHref();
}

export function whatsappHref(message?: string) {
  const text = message ?? SITE.defaultWhatsappMessage;
  if (!text) {
    return SITE.whatsappUrl;
  }
  return `${SITE.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

export function configuredSocialLinks() {
  return [
    SITE.instagramUrl
      ? {
          id: "instagram" as const,
          href: SITE.instagramUrl,
          label: "Instagram de Valcron Motors",
          display: SITE.instagramHandle,
        }
      : null,
    SITE.facebookUrl
      ? {
          id: "facebook" as const,
          href: SITE.facebookUrl,
          label: "Facebook de Valcron Motors",
          display: SITE.facebookDisplay,
        }
      : null,
    // TikTok FUERA del sitio público (orden de Gabriel, 2026-12-22:
    // «no tenemos cuenta de TikTok, sácala de todos lados»). El dato
    // SITE.tiktokUrl se conserva en el objeto SITE solo como registro
    // interno; no se enlaza en ninguna superficie pública.
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));
}

export function mapsDirectionsUrl() {
  return SITE.maps.directionsUrl;
}

export function autoDealerJsonLd() {
  const business = {
    "@type": ["Organization", "LocalBusiness", "AutoDealer"],
    "@id": `${SITE.url}/#business`,
    name: "Valcron Motors Group",
    legalName: SITE.legalName,
    alternateName: [SITE.shortName, SITE.brand],
    brand: {
      "@type": "Brand",
      name: SITE.shortName,
      alternateName: SITE.brand,
    },
    url: SITE.url,
    telephone: SITE.whatsappInternational,
    logo: `${SITE.url}/branding/valcron-logo-light.webp`,
    image: `${SITE.url}/api/public/social-image`,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.streetAddress,
      addressLocality: SITE.address.city,
      addressCountry: SITE.address.countryCode,
    },
    areaServed: {
      "@type": "Country",
      name: "República Dominicana",
    },
    sameAs: [SITE.instagramUrl, SITE.facebookUrl],
    hasMap: SITE.maps.directionsUrl,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      business,
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        name: SITE.shortName,
        alternateName: SITE.brand,
        url: SITE.url,
        inLanguage: "es-DO",
        publisher: { "@id": `${SITE.url}/#business` },
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE.url}/vehiculos?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}
