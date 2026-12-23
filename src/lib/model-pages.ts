/**
 * Páginas SEO «Importar [modelo] desde USA a RD» de los modelos principales
 * del pool de importación. Cada página enlaza a los vehículos disponibles
 * de ese modelo en /subastas y a la calculadora de importación.
 */
export type ModelPage = {
  slug: string;
  make: string;
  model: string;
  /** Nombre visible, ej. «Honda CR-V». */
  display: string;
  blurb: string;
};

export const MODEL_PAGES: readonly ModelPage[] = [
  {
    slug: "honda-cr-v",
    make: "Honda",
    model: "CR-V",
    display: "Honda CR-V",
    blurb:
      "La CR-V es de las SUV más pedidas en RD: repuestos en todas partes, buen valor de reventa y consumo razonable. Comprando en EE. UU. se consiguen unidades 2021 en adelante con título limpio o daño menor a precios que dejan margen frente al mercado local.",
  },
  {
    slug: "toyota-rav4",
    make: "Toyota",
    model: "RAV4",
    display: "Toyota RAV4",
    blurb:
      "La RAV4 combina la confiabilidad Toyota con una demanda constante en el mercado dominicano. Importarla por encargo permite elegir año, versión y millaje exactos en Copart o IAAI.",
  },
  {
    slug: "toyota-highlander",
    make: "Toyota",
    model: "Highlander",
    display: "Toyota Highlander",
    blurb:
      "Tres filas, motor fuerte y reventa sólida: la Highlander es la SUV familiar grande más buscada. En EE. UU. aparecen versiones XLE, Limited y Platinum con buen historial.",
  },
  {
    slug: "hyundai-santa-fe",
    make: "Hyundai",
    model: "Santa Fe",
    display: "Hyundai Santa Fe",
    blurb:
      "La Santa Fe ofrece equipamiento alto por menos dinero que sus rivales japonesas, y comprada en EE. UU. suele salir con daño menor y título limpio: una de las mejores relaciones precio-equipamiento para importar.",
  },
  {
    slug: "kia-sportage",
    make: "Kia",
    model: "Sportage",
    display: "Kia Sportage",
    blurb:
      "Diseño moderno y mucha tecnología por el precio: la Sportage importada por encargo llega con versiones que no siempre aparecen en el stock local.",
  },
  {
    slug: "honda-pilot",
    make: "Honda",
    model: "Pilot",
    display: "Honda Pilot",
    blurb:
      "La Pilot es la opción Honda de tres filas: espacio real para la familia y mecánica probada. Importarla desde EE. UU. da acceso a más unidades y mejores precios que el mercado local.",
  },
  {
    slug: "hyundai-tucson",
    make: "Hyundai",
    model: "Tucson",
    display: "Hyundai Tucson",
    blurb:
      "Compacta, económica y con versiones híbridas que pueden aplicar al beneficio de la Ley 103-13: la Tucson es de las importaciones más inteligentes por costo total.",
  },
  {
    slug: "kia-telluride",
    make: "Kia",
    model: "Telluride",
    display: "Kia Telluride",
    blurb:
      "La Telluride es la SUV grande premium de Kia, muy demandada y escasa en RD. Por encargo se elige la unidad exacta en EE. UU. en vez de esperar stock local.",
  },
  {
    slug: "hyundai-palisade",
    make: "Hyundai",
    model: "Palisade",
    display: "Hyundai Palisade",
    blurb:
      "Tres filas con acabado premium y precio menor que sus equivalentes japonesas: la Palisade importada deja un margen atractivo frente a su valor de mercado en RD.",
  },
  {
    slug: "mazda-cx-5",
    make: "Mazda",
    model: "CX-5",
    display: "Mazda CX-5",
    blurb:
      "La CX-5 destaca por manejo y acabado interior. En EE. UU. se encuentran unidades recientes con daño menor que puestas en RD quedan por debajo del precio local.",
  },
] as const;

export function modelPageBySlug(slug: string): ModelPage | null {
  return MODEL_PAGES.find((page) => page.slug === slug) ?? null;
}

/** Coincidencia flexible de modelo (acepta «CR-V», «CRV», «Cr-v»…). */
export function modelMatches(vehicleModel: string, target: string): boolean {
  const normalize = (value: string) =>
    value.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const current = normalize(vehicleModel);
  const wanted = normalize(target);
  return current === wanted || current.startsWith(wanted);
}
