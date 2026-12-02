export const HOME_FAQS = [
  {
    q: "¿Dónde están ubicados?",
    a: "En Av Principal 20, Santo Domingo Este, República Dominicana. Puedes visitarnos o escribir por WhatsApp al (829) 321-1271.",
  },
  {
    q: "¿Tienen vehículos disponibles en República Dominicana?",
    a: "Sí, cuando hay unidades publicadas en inventario. Cada ficha indica el estado. Si no ves lo que buscas, podemos explorar otras opciones.",
  },
  {
    q: "¿Puedo financiar mi vehículo?",
    a: "Puedes explorar escenarios de inicial, plazo y cuota estimada. Las opciones, tasas y aprobaciones las define cada banco local según tu perfil. Valcron no es un banco.",
  },
  {
    q: "¿Trabajan con bancos locales?",
    a: "Te orientamos para presentar tu caso ante instituciones financieras locales. La decisión final es del banco.",
  },
  {
    q: "¿Pueden buscar un vehículo para mí?",
    a: "Sí. Indica marca, modelo, año, presupuesto y preferencias. Revisamos inventario y otras fuentes adecuadas.",
  },
  {
    q: "¿Cómo funcionan las subastas?",
    a: "Plataformas como Copart e IAA publican vehículos con fotos y datos de lote. Te ayudamos a evaluar y cotizar el proceso. Son plataformas, no socios de Valcron.",
  },
  {
    q: "¿Puedo entregar mi vehículo?",
    a: "Sí, podemos evaluar tu unidad como parte de la compra. El valor se confirma después de revisar la unidad.",
  },
  {
    q: "¿Cómo funciona una importación?",
    a: "Cuando aplica, te orientamos en selección, compra, transporte y proceso de llegada a República Dominicana. Los tiempos y costos dependen de cada caso.",
  },
] as const;

export const PAGE_FAQS = [
  ...HOME_FAQS,
  {
    q: "¿Cómo funciona la importación por encargo?",
    a: "Es un servicio de gestión: tú eliges el vehículo en subasta en EE. UU. (Copart o IAAI) y eres su dueño desde la compra. Valcron gestiona la compra, la grúa, el flete marítimo, el despacho en aduana (DGA) y la primera placa, y cobra una gestión por tramos. El paso a paso completo está en nuestra guía de importación por encargo.",
  },
  {
    q: "¿Qué incluye el precio publicado de un vehículo de subasta?",
    a: "El precio publicado es la compra estimada en subasta más los fees de la subasta más US$1,500. No incluye flete, impuestos de importación, primera placa ni gestión: esos se cotizan aparte, por WhatsApp, según la unidad y la ruta.",
  },
  {
    q: "¿Cuánto cuesta la gestión de Valcron en un encargo?",
    a: "Por tramos según el valor del vehículo puesto en RD: US$1,000 hasta US$25,000; US$1,500 de 25 a 40 mil; US$2,000 de 40 a 70 mil; US$3,000 sobre US$70,000. Además, el servicio de dealer en RD es de RD$30,000. El Repair Fee de US$400 solo aplica cuando hay reparación y cambio de título salvage a rebuilt, y el Custom Fee de US$100 solo en trámites especiales.",
  },
  {
    q: "¿Qué vehículos se pueden importar por encargo?",
    a: "Trabajamos principalmente SUV y pickup 2021–2025 de marcas como Toyota, Honda, Kia, Hyundai, Mazda, Chevrolet, Ford, GMC, Mercedes-Benz y BMW, con condición Run and Drive y daño menor. Si buscas otro tipo de unidad, consúltanos el caso.",
  },
  {
    q: "¿Cuánto tarda una importación?",
    a: "Como rango orientativo, el proceso completo suele tomar varias semanas: días para la compra y el retiro en EE. UU., el tránsito marítimo según la ruta y los tiempos de despacho y placa en RD. No prometemos una fecha exacta: te damos el cronograma estimado de tu caso y te mantenemos informado en cada etapa.",
  },
  {
    q: "¿Cómo se paga la gestión del encargo?",
    a: "El encargo se formaliza con contrato de gestión: primero se entrega el Dealer Fee para reservar la gestión y, una vez adjudicada la subasta, se cubren la compra, los fees de subasta y la grúa en los plazos acordados. Cada pago queda documentado.",
  },
  {
    q: "¿Los vehículos híbridos tienen algún beneficio al importar?",
    a: "Sí. La Ley 103-13 reduce un 50 % los derechos e impuestos de los híbridos, y se aplica dos veces: en la liquidación de aduana al importar y en la primera placa en la DGII. Hay que clasificar el vehículo como híbrido y presentar la constancia del fabricante; en nuestra guía de híbridos y Ley 103-13 explicamos el proceso.",
  },
  {
    q: "¿Dónde están ubicados?",
    a: "En Av Principal 20, Santo Domingo Este, República Dominicana. Atiende por WhatsApp al (829) 321-1271 o desde www.valcronmotors.com.",
  },
] as const;

export const HOME_ARTICLES = [
  {
    href: "/guias/checklist-vehiculo-usado-antes-de-comprar",
    category: "Guías",
    title: "Checklist antes de comprar un usado",
    excerpt: "Qué revisar en la unidad, el historial y los costos antes de decidir.",
    image: {
      src: "/marketing/detalle-carroceria.jpg",
      alt: "Detalle de carrocería de un vehículo, fotografía ilustrativa de inspección",
    },
  },
  {
    href: "/guias/comprar-vehiculos-subastas-estados-unidos-desde-rd",
    category: "Guías",
    title: "Subastas desde República Dominicana",
    excerpt: "Cómo leer opciones en plataformas como Copart e IAA antes de ofertar.",
    image: {
      src: "/marketing/seleccion-vehiculos.jpg",
      alt: "Grupo de vehículos, fotografía ilustrativa de búsqueda de opciones",
    },
  },
  {
    href: "/blog/clean-title-salvage-rebuilt-diferencias",
    category: "Blog",
    title: "Clean Title vs Salvage",
    excerpt: "Qué indica cada tipo de título y por qué importa antes de comprar.",
    image: {
      src: "/marketing/planificacion-documentos.jpg",
      alt: "Documentos sobre un escritorio, fotografía ilustrativa de revisión de título",
    },
  },
] as const;
