import { EDITORIAL } from "@/lib/editorial-media";
import type { ContentArticle } from "@/lib/content/types";

export const GUIDE_ARTICLES: ContentArticle[] = [
  {
    kind: "guide",
    slug: "importar-vehiculo-estados-unidos-republica-dominicana",
    title: "Guía completa para importar un vehículo desde Estados Unidos a República Dominicana",
    seoTitle: "Guía para importar un vehículo de EE. UU. a RD",
    description:
      "Pasos para importar un vehículo desde Estados Unidos a República Dominicana: selección, título, transporte, Bill of Lading, despacho y primera placa, sin tasas inventadas.",
    publishedAt: "2026-06-20",
    updatedAt: "2026-09-14",
    category: "Importación",
    excerpt:
      "Una importación ordenada es una secuencia: elegir bien, documentar, mover, despachar y registrar. Esta guía recorre esa secuencia sin vender milagros.",
    hero: {
      src: EDITORIAL.carrier.src,
      alt: "Imagen ilustrativa de transporte terrestre de vehículos",
    },
    blocks: [
      {
        type: "p",
        text: "Esta guía evergreen describe el proceso habitual para importar un vehículo desde Estados Unidos a República Dominicana. No sustituye a DGA, DGII ni INTRANT. Los requisitos pueden cambiar. Confirma la información vigente con la autoridad correspondiente antes de realizar la operación.",
      },
      { type: "h2", id: "para-quien", text: "Para quién es esta guía" },
      {
        type: "p",
        text: "Para quien vive en RD —por ejemplo en Santo Domingo Este— y quiere entender el camino completo antes de pujar o firmar. Si solo necesitas el panorama general, lee el [artículo introductorio](/blog/comprar-vehiculo-estados-unidos-republica-dominicana).",
      },
      { type: "h2", id: "paso-1", text: "1. Define uso, presupuesto y plazo" },
      {
        type: "ul",
        items: [
          "Uso: diario, familiar, comercial o proyecto.",
          "Presupuesto: no solo el vehículo, el total aproximado de llegada.",
          "Plazo: si lo necesitas ya, prioriza [inventario local](/inventario).",
        ],
      },
      { type: "h2", id: "paso-2", text: "2. Selecciona la unidad con criterio de importación" },
      {
        type: "p",
        text: "Año, versión, título, daños y fotos deben aguantar una importación, no solo una captura de pantalla. Usa el método de [evaluación de subasta](/blog/evaluar-vehiculo-subasta-antes-de-ofertar) y, si aplica, la [lectura de ficha Copart/IAA](/guias/leer-publicacion-copart-iaa).",
      },
      { type: "h2", id: "paso-3", text: "3. Título y propiedad en Estados Unidos" },
      {
        type: "p",
        text: "El título estadounidense acredita propiedad y marcas legales del estado emisor. Hay que entender si es clean, salvage o rebuilt. El título no es la matrícula dominicana. Ver [diferencias de título](/blog/clean-title-salvage-rebuilt-diferencias).",
      },
      { type: "h2", id: "paso-4", text: "4. Compra y salida del yard" },
      {
        type: "p",
        text: "En subasta hay liquidación, fees y ventanas para retirar. El transporte interno en EE. UU. lleva la unidad al puerto o al consolidado. Sin esta etapa no hay embarque.",
      },
      { type: "h2", id: "paso-5", text: "5. Transporte marítimo y Bill of Lading" },
      {
        type: "p",
        text: "El Bill of Lading (conocimiento de embarque) documenta que la carga fue recibida para transporte marítimo y bajo qué condiciones. Es pieza del expediente, no un trámite simbólico. Guarda copia. El booking y el tránsito dependen de ruta y naviera; no hay un plazo único publicable con honestidad.",
      },
      { type: "h2", id: "paso-6", text: "6. Arribo y despacho en República Dominicana" },
      {
        type: "p",
        text: "El despacho de un vehículo importado se gestiona ante la Dirección General de Aduanas (DGA), con implicaciones tributarias que también involucran a la DGII según el caso. La clasificación, el valor y los documentos exigidos son materia oficial. Esta guía no publica tasas ni exenciones. Pide la lista vigente para ese vehículo.",
      },
      { type: "h2", id: "paso-7", text: "7. Primera placa e INTRANT" },
      {
        type: "p",
        text: "La primera placa de un vehículo importado sigue el procedimiento de registro en República Dominicana, en el que interviene INTRANT y las oficinas competentes. Requisitos de inspección, seguros y documentos pueden actualizarse. No uses un checklist de redes como fuente legal.",
      },
      { type: "h2", id: "paso-8", text: "8. Entrega y revisión en destino" },
      {
        type: "p",
        text: "Al recibir, compara VIN, título y estado físico con lo pactado. Un [checklist de vehículo usado](/guias/checklist-vehiculo-usado-antes-de-comprar) sigue siendo útil el día de la entrega.",
      },
      {
        type: "callout",
        title: "Dónde entra Valcron Motors",
        text: "Como dealer en Av Principal 20, Santo Domingo Este, orientamos búsqueda, costos documentados e importación. No somos Aduanas ni el banco. Para iniciar el flujo, visita [Importación](/importacion) o [solicita un vehículo](/contacto).",
      },
    ],
    faq: [
      {
        question: "¿Qué es el Bill of Lading?",
        answer:
          "Es el documento de transporte marítimo que respalda el embarque de la carga. Forma parte del expediente de importación.",
      },
      {
        question: "¿Puedo calcular impuestos exactos en esta página?",
        answer:
          "No. Los gravámenes dependen de la norma y del caso. Usa estimaciones solo como brújula y confirma con DGA/DGII o tu gestor.",
      },
      {
        question: "¿Necesito siempre una subasta?",
        answer:
          "No. Puedes importar otras compras en EE. UU. o elegir stock ya en RD. La subasta es un canal, no un requisito.",
      },
    ],
    related: [
      { kind: "guide", slug: "calcular-costo-total-importar-vehiculo" },
      { kind: "guide", slug: "comprar-vehiculos-subastas-estados-unidos-desde-rd" },
      { kind: "blog", slug: "errores-comunes-importar-vehiculo-estados-unidos" },
    ],
    cta: { href: "/importacion", label: "Conocer importación" },
  },
  {
    kind: "guide",
    slug: "comprar-vehiculos-subastas-estados-unidos-desde-rd",
    title: "Guía para comprar vehículos en subastas de Estados Unidos desde República Dominicana",
    seoTitle: "Comprar en subastas de EE. UU. desde República Dominicana",
    description:
      "Cómo funciona la compra en subastas de Estados Unidos desde RD: plataformas, pujas, retiro, transporte e importación, con Copart e IAA como fuentes —no como socios.",
    publishedAt: "2026-06-28",
    updatedAt: "2026-09-11",
    category: "Subastas",
    excerpt:
      "Comprar en subasta desde RD es un encadenamiento de cuenta, puja, yard y puerto. Esta guía ordena ese encadenamiento.",
    hero: {
      src: EDITORIAL.processSearch.src,
      alt: "Grupo de vehículos, fotografía ilustrativa de búsqueda de opciones de subasta",
    },
    blocks: [
      {
        type: "p",
        text: "Las subastas de vehículos en Estados Unidos permiten pujar o, cuando existe, comprar ahora. Desde República Dominicana el comprador rara vez está en el yard. Por eso el proceso se apoya en cuentas, representantes y un dealer que sepa leer costos. Copart e IAA/IAAI son plataformas; no son socios de Valcron Motors.",
      },
      { type: "h2", id: "como-funciona", text: "Cómo funciona una subasta, en corto" },
      {
        type: "ol",
        items: [
          "Se publica el lote con fotos, título reportado y daños.",
          "Hay subasta en vivo, puja anticipada o buy now, según el lote.",
          "Si ganas, liquidas en los plazos de la plataforma.",
          "Retiras o autorizas el transporte hacia el puerto.",
          "Empieza la importación a RD, que es otro proceso.",
        ],
      },
      { type: "h2", id: "plataformas", text: "Plataformas que verás con más frecuencia" },
      {
        type: "p",
        text: "Copart e IAA concentran mucho inventario de seguro. Elige por la unidad, no por el logo. Contrasta con [Copart vs IAA](/blog/copart-vs-iaa-subastas-vehiculos-estados-unidos).",
      },
      { type: "h2", id: "desde-rd", text: "Qué cambia cuando compras desde RD" },
      {
        type: "ul",
        items: [
          "Depósitos y comisiones de plataforma se pagan en el esquema de EE. UU.",
          "El flete interno depende del estado del yard.",
          "Nadie te entrega el carro en Santo Domingo Este el mismo día de la puja.",
          "El precio de cierre no incluye DGA ni primera placa.",
        ],
      },
      { type: "h2", id: "antes-de-pujar", text: "Antes de pujar" },
      {
        type: "p",
        text: "Lee la ficha completa. Fija un techo con costo total aproximado. Si no entiendes un campo, no lo rellenes con esperanza. La [lectura paso a paso de Copart o IAA](/guias/leer-publicacion-copart-iaa) está hecha para eso.",
      },
      {
        type: "callout",
        title: "Oferta actual, compra ahora y precio de venta",
        text: "Oferta actual es la puja vigente. Compra ahora es un precio de cierre inmediato cuando existe. Precio de venta en RD es otra cosa, de un vehículo ya ofrecido localmente. No los mezcles.",
      },
      { type: "h2", id: "despues", text: "Después de ganar" },
      {
        type: "p",
        text: "Documenta el lote, el pago y el transporte. Enlaza el caso con la [guía de importación](/guias/importar-vehiculo-estados-unidos-republica-dominicana). Si prefieres que Valcron Motors busque por ti, usa [Subastas](/subastas) o WhatsApp.",
      },
    ],
    faq: [
      {
        question: "¿Qué significa Run and Drive?",
        answer:
          "Que en la inspección el vehículo arrancó y se desplazó según el criterio de esa plataforma. No es un peritaje completo.",
      },
      {
        question: "¿Puedo ir yo al yard en Estados Unidos?",
        answer:
          "A veces, con las reglas de cada plataforma y yard. Desde RD lo habitual es operar a distancia con fotos oficiales y un proceso de retiro autorizado.",
      },
    ],
    related: [
      { kind: "guide", slug: "leer-publicacion-copart-iaa" },
      { kind: "blog", slug: "evaluar-vehiculo-subasta-antes-de-ofertar" },
      { kind: "guide", slug: "importar-vehiculo-estados-unidos-republica-dominicana" },
    ],
    cta: { href: "/subastas", label: "Ver subastas" },
  },
  {
    kind: "guide",
    slug: "leer-publicacion-copart-iaa",
    title: "Cómo leer una publicación de Copart o IAA paso a paso",
    seoTitle: "Cómo leer una publicación de Copart o IAA",
    description:
      "Guía para leer un listado de Copart o IAA: VIN, título, daños, Run and Drive, llaves, odómetro y fotos, pensada para compradores en República Dominicana.",
    publishedAt: "2026-07-05",
    updatedAt: "2026-09-09",
    category: "Subastas",
    excerpt:
      "Una ficha de subasta se lee de arriba hacia abajo, campo por campo. Esta guía te da ese recorrido.",
    hero: {
      src: EDITORIAL.headlights.src,
      alt: "Imagen ilustrativa de faros y frente de un vehículo",
    },
    blocks: [
      {
        type: "p",
        text: "Copart e IAA/IAAI organizan la información con campos parecidos, no idénticos. El hábito útil es el mismo: no saltar a las fotos bonitas. Esta guía es un recorrido. El criterio de oferta está en [cómo evaluar antes de ofertar](/blog/evaluar-vehiculo-subasta-antes-de-ofertar).",
      },
      { type: "h2", id: "identidad", text: "1. Identidad del lote" },
      {
        type: "ul",
        items: [
          "Número de lote (lot).",
          "Año, marca, modelo y versión si aparece.",
          "VIN: contrastar con la [guía del VIN](/guias/guia-vin-identificar-verificar-vehiculo).",
          "Ubicación del yard: impacta el flete interno en EE. UU.",
        ],
      },
      { type: "h2", id: "titulo", text: "2. Título" },
      {
        type: "p",
        text: "Busca el tipo de título y el estado emisor. Clean, salvage, rebuilt u otras marcas no son intercambiables. Si el campo está vacío o es ambiguo, detente. Ver [Clean, Salvage y Rebuilt](/blog/clean-title-salvage-rebuilt-diferencias).",
      },
      { type: "h2", id: "danos", text: "3. Primary damage y secondary damage" },
      {
        type: "p",
        text: "Primary damage es el daño principal reportado en la inspección (frente, trasera, costado, inundación, vandalismo, etc., según el catálogo de esa plataforma). Secondary damage es un daño adicional anotado. Ninguno describe el 100 % de la unidad. Cruza siempre con fotos.",
      },
      { type: "h2", id: "condicion", text: "4. Condición operativa" },
      {
        type: "ul",
        items: [
          "Run and Drive: arrancó y se movió en la inspección.",
          "Starts: a veces aparece como que enciende, sin afirmar desplazamiento.",
          "Keys: si hay llaves reportadas.",
          "Odometer: valor y, cuando existe, calificación de exactitud.",
        ],
      },
      { type: "h2", id: "fotos-guia", text: "5. Recorrido de fotos" },
      {
        type: "ol",
        items: [
          "Cuatro costados y techo, si existen.",
          "Zona del daño declarado, de cerca y de lejos.",
          "Interior: asientos, tablero, testigos.",
          "Compartimento de motor y bajos cuando hay imagen.",
          "Documentos fotografiados, si la plataforma los muestra.",
        ],
      },
      { type: "h2", id: "precio-ficha", text: "6. Precio en la ficha" },
      {
        type: "p",
        text: "Current bid es oferta actual. Buy now es compra inmediata si está activa. Un estimado de la plataforma no es tu costo en RD. Anótalo y pásalo a la [guía de costo total](/guias/calcular-costo-total-importar-vehiculo).",
      },
      {
        type: "callout",
        title: "No hay campo de “socio Valcron”",
        text: "La ficha es de la plataforma. Valcron Motors puede ayudarte a interpretarla y a gestionar la compra, sin presentar a Copart o IAA como aliados comerciales.",
      },
    ],
    faq: [
      {
        question: "¿Primary damage es lo único que debo reparar?",
        answer:
          "No. Es lo que el inspector anotó como daño principal. Puede haber más. Las fotos y una inspección posterior completan el cuadro.",
      },
      {
        question: "¿Si hay llaves ya está resuelto el arranque?",
        answer:
          "No. Keys indica presencia de llave reportada, no el estado del inmovilizador ni de la batería el día que retires.",
      },
    ],
    related: [
      { kind: "blog", slug: "evaluar-vehiculo-subasta-antes-de-ofertar" },
      { kind: "guide", slug: "comprar-vehiculos-subastas-estados-unidos-desde-rd" },
      { kind: "blog", slug: "copart-vs-iaa-subastas-vehiculos-estados-unidos" },
    ],
    cta: { href: "/subastas", label: "Ver subastas" },
  },
  {
    kind: "guide",
    slug: "calcular-costo-total-importar-vehiculo",
    title: "Guía para calcular el costo total aproximado de importar un vehículo",
    seoTitle: "Calcular el costo aproximado de importar un vehículo a RD",
    description:
      "Partidas que intervienen al importar un vehículo de Estados Unidos a República Dominicana y cómo armar un estimado sin inventar impuestos ni tasas.",
    publishedAt: "2026-07-12",
    updatedAt: "2026-09-13",
    category: "Importación",
    excerpt:
      "El costo total no es un número mágico. Es una suma de partidas. Esta guía nombra las partidas y deja los gravámenes a la autoridad vigente.",
    hero: {
      src: EDITORIAL.processFinance.src,
      alt: "Escritorio de trabajo, fotografía ilustrativa de planificación de costos",
    },
    blocks: [
      {
        type: "p",
        text: "Calcular el costo aproximado de importar un vehículo a República Dominicana sirve para no ofertar por encima de tu realidad. Un estimado no es una factura de Aduanas. Usa esta guía como estructura y confirma gravámenes con DGA y DGII.",
      },
      { type: "h2", id: "partidas", text: "Partidas que suelen intervenir" },
      {
        type: "ol",
        items: [
          "Precio del vehículo o cierre de subasta.",
          "Fees de plataforma y pagos asociados a la compra en EE. UU.",
          "Transporte terrestre hasta el puerto o consolidado.",
          "Flete marítimo y recargos de la ruta.",
          "Seguro de tránsito, cuando se contrata.",
          "Despacho en República Dominicana (criterio oficial, no un porcentaje de blog).",
          "Gastos locales: manejo, inspección, primera placa y trámites de registro.",
          "Reparación o acondicionamiento, si la condición lo exige.",
        ],
      },
      { type: "h2", id: "cif", text: "Qué es el valor CIF (y qué no es)" },
      {
        type: "p",
        text: "CIF agrupa, en comercio internacional, valor de la mercancía más flete y seguro hasta el destino convenido. Es una base de referencia de llegada, no “el impuesto”. Los tributos se determinan según la normativa aduanera y tributaria vigente.",
      },
      { type: "h2", id: "no-inventar", text: "Lo que esta guía no va a hacer" },
      {
        type: "ul",
        items: [
          "No publica un arancel vigente ni una exención de Ley 103-13.",
          "No convierte una oferta actual de subasta en precio de venta en Santo Domingo.",
          "No usa la tasa interna de un dealer como tipo de cambio oficial.",
        ],
      },
      {
        type: "callout",
        title: "Herramienta del sitio",
        text: "Puedes simular escenarios en las [calculadoras](/calculadoras) y en la [calculadora de importación](/calculadoras/importacion). El resultado es una estimación de trabajo, no un cobro de DGA.",
      },
      { type: "h2", id: "metodo", text: "Método corto para un techo de compra" },
      {
        type: "p",
        text: "Suma las partidas que ya conoces. Deja un colchón para las que no conoces. Resta ese total del máximo que puedes destinar. Lo que queda es tu techo de puja, no al revés. Los [errores comunes de importación](/blog/errores-comunes-importar-vehiculo-estados-unidos) empiezan cuando se invierte ese orden.",
      },
      {
        type: "p",
        text: "Cuando quieras un estimado sobre una unidad concreta, habla con Valcron Motors desde [Importación](/importacion) o WhatsApp, con link de lote o año/marca/modelo.",
      },
    ],
    faq: [
      {
        question: "¿El precio publicado en inventario ya es el costo total importado?",
        answer:
          "Si la unidad está disponible en RD, el precio de venta es el de esa publicación, no un bid de subasta. Si está en subasta, el precio publicado no es la entrega final.",
      },
      {
        question: "¿Puedo usar cualquier tipo de cambio?",
        answer:
          "Para tu presupuesto personal usa una referencia actual de mercado. El tipo que aplique en un cobro oficial o bancario lo define esa operación, no este artículo.",
      },
    ],
    related: [
      { kind: "guide", slug: "importar-vehiculo-estados-unidos-republica-dominicana" },
      { kind: "blog", slug: "errores-comunes-importar-vehiculo-estados-unidos" },
      { kind: "guide", slug: "comprar-vehiculos-subastas-estados-unidos-desde-rd" },
    ],
    cta: { href: "/calculadoras", label: "Ver calculadoras" },
  },
  {
    kind: "guide",
    slug: "checklist-vehiculo-usado-antes-de-comprar",
    title: "Checklist para revisar un vehículo usado antes de comprarlo",
    seoTitle: "Checklist para comprar un vehículo usado en RD",
    description:
      "Lista práctica para revisar un vehículo usado en República Dominicana: documentos, VIN, carrocería, mecánica e historial, útil en compra local o tras importar.",
    publishedAt: "2026-07-22",
    updatedAt: "2026-09-07",
    category: "Compra en RD",
    excerpt:
      "Una compra usada se sostiene con lista, no con emoción. Este checklist cubre papeles, identidad y estado físico.",
    hero: {
      src: EDITORIAL.cabin.src,
      alt: "Detalle de carrocería de un vehículo, fotografía ilustrativa de inspección",
    },
    blocks: [
      {
        type: "p",
        text: "Este checklist sirve para un usado en República Dominicana: stock de dealer, particular o unidad recién importada. No reemplaza un taller de tu confianza. Complementa el [VIN](/guias/guia-vin-identificar-verificar-vehiculo) y, si viene de subasta, la [evaluación de lote](/blog/evaluar-vehiculo-subasta-antes-de-ofertar).",
      },
      { type: "h2", id: "papeles", text: "Documentos" },
      {
        type: "ul",
        items: [
          "Identidad del vendedor y coincidencia con el documento del vehículo.",
          "Matrícula o expediente de importación, según el caso.",
          "Historial de mantenimiento si existe, sin inventar servicios no mostrados.",
          "Cualquier gravamen o limitación que el vendedor declare.",
        ],
      },
      { type: "h2", id: "identidad", text: "Identidad de la unidad" },
      {
        type: "ul",
        items: [
          "VIN en tablero, chapa y documentos: deben coincidir.",
          "Año, marca, modelo y versión iguales en ficha y en el auto.",
          "Kilometraje: coherencia entre tablero, desgaste y servicios. Millas vs kilómetros: confirma la unidad.",
        ],
      },
      { type: "h2", id: "carroceria", text: "Carrocería y estructura" },
      {
        type: "ul",
        items: [
          "Holguras de paneles, tono de pintura y sellos.",
          "Pisos, gomas de puertas y olores a humedad.",
          "Cristales, techo y puntos de impacto.",
        ],
      },
      { type: "h2", id: "mecanica", text: "Mecánica y prueba de ruta" },
      {
        type: "ul",
        items: [
          "Arranque en frío, ruidos, fugas visibles.",
          "Transmisión: cambios, patinaje, comportamiento en pendiente (incluye CVT si aplica).",
          "Frenos, dirección y tren delantero.",
          "Aire, electrónicos y testigos del tablero.",
        ],
      },
      { type: "h2", id: "preguntas", text: "Preguntas que debes hacer" },
      {
        type: "ol",
        items: [
          "¿Por qué se vende?",
          "¿Hubo reparación estructural o de airbags?",
          "¿El kilometraje está en millas o kilómetros y se documentó la conversión?",
          "¿Qué queda pendiente de taller?",
          "Si es importado: ¿qué título tenía en EE. UU.?",
        ],
      },
      {
        type: "callout",
        title: "Compra local vs importar",
        text: "Localmente ves el auto ya. Importar añade tiempo y partidas. Ninguna es “mejor” en abstracto: depende de stock, plazo y tolerancia a incertidumbre. Compara con el [inventario](/inventario).",
      },
    ],
    faq: [
      {
        question: "¿AWD y 4WD se revisan igual?",
        answer:
          "No exactamente. Ambos implican más tren de fuerza que un tracción delantera. En prueba de ruta y en inspección de bajos hay que prestar atención a ruidos y fugas específicas.",
      },
      {
        question: "¿Este checklist vale para un híbrido?",
        answer:
          "Sí como base. Suma batería, conectores y, si es enchufable o eléctrico, hábito de carga. Ver el artículo de [híbridos en RD](/blog/vehiculos-hibridos-republica-dominicana).",
      },
    ],
    related: [
      { kind: "guide", slug: "guia-vin-identificar-verificar-vehiculo" },
      { kind: "blog", slug: "vehiculos-hibridos-republica-dominicana" },
      { kind: "guide", slug: "importar-vehiculo-estados-unidos-republica-dominicana" },
    ],
    cta: { href: "/inventario", label: "Explorar vehículos" },
  },
  {
    kind: "guide",
    slug: "guia-vin-identificar-verificar-vehiculo",
    title: "Guía del VIN: cómo identificar y verificar un vehículo",
    seoTitle: "Guía del VIN: identificar y verificar un vehículo",
    description:
      "Qué es el VIN, dónde encontrarlo y cómo usarlo para identificar un vehículo en subasta o en una compra usada en República Dominicana.",
    publishedAt: "2026-08-01",
    updatedAt: "2026-09-06",
    category: "Educación",
    excerpt:
      "El VIN es el identificador del vehículo. Leer y contrastar ese código evita comprar una ficha que no coincide con el metal.",
    hero: {
      src: EDITORIAL.interiorLeather.src,
      alt: "Imagen ilustrativa del tablero de un vehículo",
    },
    blocks: [
      {
        type: "p",
        text: "El VIN (Vehicle Identification Number) es un código de 17 caracteres que identifica un vehículo en particular. No es el número de placa. En subastas de Estados Unidos y en compras en República Dominicana es la llave para cruzar documentos, historial y la unidad física.",
      },
      { type: "h2", id: "donde", text: "Dónde suele estar" },
      {
        type: "ul",
        items: [
          "Placa visible en el tablero, lado del conductor, vista desde el parabrisas.",
          "Etiqueta en marco de puerta.",
          "Documentos: título de EE. UU., ficha de subasta, matrícula o expediente local.",
        ],
      },
      { type: "h2", id: "como-se-lee", text: "Cómo se lee, sin mitología" },
      {
        type: "p",
        text: "Los 17 caracteres siguen un estándar: información de fabricante, atributos del modelo y un identificador secuencial. No hace falta memorizar cada posición para usarlo bien. Lo crítico es que el VIN de la ficha, el del metal y el del título sean el mismo, sin caracteres alterados. El VIN no usa las letras I, O y Q para evitar confusión con números.",
      },
      { type: "h2", id: "verificar", text: "Cómo verificarlo en la práctica" },
      {
        type: "ol",
        items: [
          "Cópialo de la ficha de Copart, IAA o del anuncio local.",
          "Compáralo carácter a carácter con fotos del tablero si existen.",
          "Úsalo en un reporte de historial de EE. UU. cuando esté disponible y sea pertinente.",
          "En RD, contrastarlo con los documentos de importación o registro.",
        ],
      },
      { type: "h2", id: "historial", text: "Historial: qué esperar y qué no" },
      {
        type: "p",
        text: "Un reporte puede mostrar registros de seguro, odómetro o títulos en EE. UU. No cubre necesariamente talleres de República Dominicana ni “deja el auto perfecto”. Ausencia de evento en un reporte no es prueba de ausencia de daño.",
      },
      {
        type: "callout",
        title: "Si el VIN no coincide",
        text: "Detén la compra. Un desajuste entre ficha, título y chapa no se resuelve con un descuento improvisado.",
      },
      {
        type: "p",
        text: "En una publicación de subasta, el VIN es el primer ancla de la [lectura de ficha](/guias/leer-publicacion-copart-iaa). En una compra presencial, entra en el [checklist de usado](/guias/checklist-vehiculo-usado-antes-de-comprar).",
      },
    ],
    faq: [
      {
        question: "¿El VIN dice si el título es salvage?",
        answer:
          "El VIN identifica la unidad. El estatus de título aparece en documentos y reportes, no “dentro” del código como una etiqueta mágica.",
      },
      {
        question: "¿Debo publicar el VIN completo en redes?",
        answer:
          "Para una consulta privada con el dealer puede ser útil. No es necesario exponerlo en comentarios públicos.",
      },
    ],
    related: [
      { kind: "guide", slug: "leer-publicacion-copart-iaa" },
      { kind: "guide", slug: "checklist-vehiculo-usado-antes-de-comprar" },
      { kind: "blog", slug: "clean-title-salvage-rebuilt-diferencias" },
    ],
    cta: { href: "/inventario", label: "Ver inventario" },
  },
  {
    kind: "guide",
    slug: "importacion-por-encargo",
    title: "Importación por encargo: cómo funciona el servicio paso a paso",
    seoTitle: "Importación por encargo en República Dominicana | Valcron Motors",
    description:
      "Cómo funciona la importación por encargo con Valcron Motors: tú eliges el vehículo y eres su dueño; nosotros gestionamos subasta, transporte, aduana y primera placa. Pasos, costos y gestión por tramos.",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    category: "Importación",
    excerpt:
      "Importar por encargo no es comprar un carro «a ciegas»: es un servicio de gestión con pasos, documentos y costos separados. Aquí está el proceso completo, sin letra pequeña.",
    hero: {
      src: EDITORIAL.port.src,
      alt: "Puerto y logística de vehículos, fotografía ilustrativa del proceso de importación",
    },
    blocks: [
      {
        type: "p",
        text: "La importación por encargo es la forma de traer un vehículo de Estados Unidos eligiendo tú la unidad exacta —año, versión, color, millaje y condición— en vez de limitarte al stock que haya en el país. En Valcron Motors este servicio funciona con una regla clara desde el primer día: **el vehículo es tuyo y los costos son tuyos; nosotros cobramos la gestión**. No vendemos el vehículo de subasta como si fuera nuestro: lo compramos a tu nombre, lo movemos, lo despachamos y te lo entregamos con su primera placa, cobrando una tarifa de gestión definida por tramos. Esta guía explica cada paso, qué pagas en cada etapa y qué significan los precios que ves publicados en este sitio.",
      },
      { type: "h2", id: "modelo-servicio", text: "Un servicio de gestión, no una venta disfrazada" },
      {
        type: "p",
        text: "La diferencia importa. En una venta tradicional, el dealer pone el precio final y asume el riesgo de la unidad. En la importación por encargo, tú apruebas la unidad y el presupuesto antes de que se mueva un solo dólar: la compra en subasta, los cargos de la plataforma, el transporte y los tributos se pagan por lo que realmente cuestan, con sus documentos. Nuestra remuneración es la gestión, publicada por tramos según el valor del vehículo puesto en República Dominicana: US$1,000 para vehículos de hasta US$25,000; US$1,500 entre US$25,000 y US$40,000; US$2,000 entre US$40,000 y US$70,000; y US$3,000 por encima de US$70,000. A eso se suma el servicio de dealer en República Dominicana, de RD$30,000, y solo cuando el caso lo requiere: el Repair Fee de US$400, que aplica únicamente cuando hay reparación y cambio de título de salvage a rebuilt, y el Custom Fee de US$100 para trámites especiales. Nada de esto se esconde en el precio del vehículo.",
      },
      { type: "h2", id: "paso-1", text: "Paso 1: eliges el vehículo en subasta" },
      {
        type: "p",
        text: "Todo empieza con la selección. Trabajamos sobre las subastas de Copart e IAAI en Estados Unidos, concentrándonos en SUV y pickup de años recientes (2021–2025), con condición Run and Drive y daño menor, que es donde el mercado dominicano encuentra mejor valor. Tú puedes llegar con un lote ya identificado o pedirnos opciones según tu presupuesto y el uso que le darás. Antes de ofertar revisamos contigo la ficha completa: fotos, tipo de título, daño principal, millaje y ubicación del patio, porque cada uno de esos datos cambia el costo final. Si la unidad no aguanta el análisis, no se oferta — así de simple. La [guía para leer una publicación de Copart o IAA](/guias/leer-publicacion-copart-iaa) explica ese recorrido campo por campo.",
      },
      { type: "h2", id: "paso-2", text: "Paso 2: compra estimada, fees y aprobación" },
      {
        type: "p",
        text: "Con la unidad elegida se arma el estimado: precio de compra esperado en la subasta más los fees propios de la plataforma (comisión del comprador, cargos de gestión y de internet de la subasta). Los precios que ves publicados en el catálogo de subastas de este sitio se construyen exactamente así: **compra estimada + fees de subasta + US$1,500**. Ese número es el punto de partida del encargo, y es importante entender lo que **no** incluye: no incluye el flete, los impuestos de importación, la primera placa ni la gestión completa del caso, que se cotizan aparte —normalmente por WhatsApp— según la unidad y la ruta. Antes de la subasta tú apruebas el techo de oferta; si el lote se pasa de ese techo, no se compra. Sin sorpresas posteriores: cada cargo de esta etapa queda documentado con la liquidación de la plataforma.",
      },
      { type: "h2", id: "paso-3", text: "Paso 3: grúa y movimiento dentro de Estados Unidos" },
      {
        type: "p",
        text: "Ganada la subasta, el vehículo hay que retirarlo del patio dentro de los plazos de la plataforma y moverlo al puerto o al punto de consolidación. Ese movimiento se hace en grúa o transporte terrestre y su costo depende de la distancia entre el patio y el puerto de salida — por eso la ubicación del lote se revisa desde el paso 1. En esta etapa también se consolida el expediente de salida: título estadounidense, documentos de compra y el Bill of Lading cuando el vehículo embarca. Un expediente ordenado aquí es lo que hace fluido el despacho en República Dominicana; un papel mal hecho en Estados Unidos se convierte en semanas de atraso en destino.",
      },
      { type: "h2", id: "paso-4", text: "Paso 4: flete marítimo y llegada al país" },
      {
        type: "p",
        text: "El vehículo viaja por vía marítima desde el puerto de salida en Estados Unidos hasta el puerto dominicano. El flete es una partida variable: depende de la ruta, la naviera, el tamaño de la unidad y las condiciones del momento, por lo que se cotiza para cada caso en vez de prometerse como cifra fija. Durante el tránsito te mantenemos informado del estado del embarque. Al arribo, la unidad pasa por el proceso portuario y queda disponible para su despacho aduanal, con el Bill of Lading como documento central del expediente.",
      },
      { type: "h2", id: "paso-5", text: "Paso 5: aduana (DGA), impuestos y primera placa" },
      {
        type: "p",
        text: "En República Dominicana el vehículo se declara ante la Dirección General de Aduanas (DGA), que liquida los tributos correspondientes según la clasificación y el valor de la unidad. Los impuestos forman parte del costo del vehículo puesto en el país y varían por caso; no son un cargo de Valcron ni un porcentaje que inventemos en una página web: salen de la liquidación oficial. Completado el despacho, se gestiona la primera placa y la matrícula a nombre del comprador, para que el vehículo quede legalmente listo para circular y para su entrega. Si el vehículo es híbrido, en esta etapa puede aplicar el beneficio de la Ley 103-13, que explicamos en la [guía de híbridos y Ley 103-13](/guias/hibridos-ley-103-13).",
      },
      { type: "h2", id: "paso-6", text: "Paso 6: entrega" },
      {
        type: "p",
        text: "La entrega se hace en nuestro dealer en Santo Domingo Este, revisando contigo la unidad contra lo pactado: VIN, título, estado físico y documentos. Si el encargo incluyó reparación para cambio de título (salvage a rebuilt), ese proceso se completa y se documenta antes de la entrega. Al final del proceso tienes algo que el stock local no siempre puede darte: el vehículo exacto que elegiste, con cada costo explicado y cada papel en regla.",
      },
      {
        type: "callout",
        title: "Respaldo formal",
        text: "Valcron Motors Group SRL es un dealer importador registrado (RNC 133628988) con Licencia de Distribuidor Importador de la DGII vigente hasta 2031. La importación por encargo se formaliza con contrato de gestión: primero se entrega el Dealer Fee para reservar la gestión y, adjudicada la subasta, el cliente cubre la compra, los fees y la grúa en los plazos acordados. Escríbenos por WhatsApp al (829) 321-1271 para cotizar tu caso.",
      },
      {
        type: "p",
        text: "Si todavía estás en la etapa de entender el proceso general, la [guía completa para importar un vehículo desde Estados Unidos](/guias/importar-vehiculo-estados-unidos-republica-dominicana) y la [guía de costo total](/guias/calcular-costo-total-importar-vehiculo) son el complemento natural de esta página. Y si prefieres ver opciones ya disponibles en el país, revisa el [inventario local](/inventario).",
      },
    ],
    faq: [
      {
        question: "¿El precio publicado de un vehículo de subasta es el precio final puesto en RD?",
        answer:
          "No. El precio publicado es compra estimada + fees de subasta + US$1,500. El flete, los impuestos, la primera placa y la gestión se cotizan aparte según el caso.",
      },
      {
        question: "¿Quién es el dueño del vehículo durante el proceso?",
        answer:
          "Tú. Valcron presta un servicio de gestión: la compra se hace para ti y los costos del vehículo son tuyos; nuestra tarifa es la gestión por tramos.",
      },
      {
        question: "¿Cuánto cuesta la gestión de Valcron?",
        answer:
          "Según el valor del vehículo puesto en RD: US$1,000 hasta US$25,000; US$1,500 de 25 a 40 mil; US$2,000 de 40 a 70 mil; US$3,000 sobre US$70,000. Más RD$30,000 de servicio de dealer en RD. El Repair Fee (US$400) solo aplica con reparación y cambio de título salvage a rebuilt, y el Custom Fee (US$100) solo en trámites especiales.",
      },
      {
        question: "¿Puedo traer un vehículo que no sea de subasta?",
        answer:
          "El encargo está pensado para compras en subasta en EE. UU. Si tienes otra compra en Estados Unidos, consúltanos por WhatsApp y evaluamos el caso.",
      },
    ],
    related: [
      { kind: "guide", slug: "importar-vehiculo-estados-unidos-republica-dominicana" },
      { kind: "guide", slug: "calcular-costo-total-importar-vehiculo" },
      { kind: "guide", slug: "hibridos-ley-103-13" },
    ],
    cta: { href: "/importacion", label: "Cotizar mi importación" },
  },
  {
    kind: "guide",
    slug: "hibridos-ley-103-13",
    title: "Vehículos híbridos y Ley 103-13: cómo se aplica la reducción del 50 %",
    seoTitle: "Ley 103-13 e híbridos en RD: reducción del 50 % paso a paso",
    description:
      "La Ley 103-13 reduce un 50 % los derechos e impuestos de los vehículos híbridos en República Dominicana, y se aplica dos veces: en aduana al importar y en la primera placa. Requisitos, pasos y advertencias.",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    category: "Importación",
    excerpt:
      "El beneficio de la Ley 103-13 no se aplica solo ni una sola vez: hay que reclamarlo en aduana al importar y otra vez en la primera placa. Esta guía explica dónde se pierde si no se hace bien.",
    hero: {
      src: EDITORIAL.hybridEv.src,
      alt: "Vehículo híbrido, fotografía ilustrativa de tecnología híbrida",
    },
    blocks: [
      {
        type: "p",
        text: "La Ley 103-13, de incentivo a la importación de vehículos de energía no convencional, establece para los vehículos híbridos una reducción del 50 % en los derechos e impuestos de importación, incluida la primera placa. Es uno de los beneficios más valiosos —y más mal aplicados— al importar a República Dominicana. El error más común es creer que la reducción «sale automática» en algún punto del proceso. No sale: hay que clasificar bien el vehículo y reclamar el beneficio en **dos momentos distintos**, y si se falla en el primero, esa parte se pierde. Esta guía explica los dos momentos, los documentos que lo sostienen y las revisiones que hay que hacer antes de pagar.",
      },
      { type: "h2", id: "momento-1", text: "Primer momento: la liquidación de aduana (DGA)" },
      {
        type: "p",
        text: "La primera aplicación del 50 % ocurre al importar, dentro de la liquidación de la declaración aduanera (DUA) ante la Dirección General de Aduanas. Para que la liquidación nazca correcta, el vehículo debe declararse **clasificado como híbrido** desde el inicio, y el expediente debe incluir la **constancia del fabricante** que acredita la tecnología híbrida de esa unidad. Según el artículo 3 de la ley, la reducción alcanza también el ITBIS de importación, no solo el arancel. El punto práctico es este: si el agente declara el vehículo como un vehículo convencional de gasolina, la liquidación sale sin el beneficio y corregirlo después no es el trámite normal. Por eso la instrucción al agente aduanal debe ser expresa —vehículo híbrido, Ley 103-13— y la liquidación debe **revisarse línea por línea antes de pagarla**, verificando que la clasificación, el arancel y el ITBIS reflejen la reducción. Una vez pagada una liquidación mal hecha, el dinero de esa mitad no se recupera por la vía ordinaria.",
      },
      { type: "h2", id: "momento-2", text: "Segundo momento: la primera placa (DGII)" },
      {
        type: "p",
        text: "La segunda aplicación llega cuando el vehículo se vende y se emite su **primera placa**. La primera placa de un vehículo importado se calcula normalmente sobre el valor CIF; con la Ley 103-13, ese cálculo se hace aplicando la reducción del 50 %. El detalle que casi nadie conoce: el trámite debe hacerse mediante **depósito de documentos en el Departamento de Vehículos de Motor de la DGII**, porque la solicitud de matrícula en línea cobra el 100 % del valor, sin aplicar el beneficio. Es decir, el canal digital «rápido» hace perder la mitad del beneficio de placa. Con el depósito presencial y el expediente que respalda la condición híbrida, la placa se emite con la reducción aplicada. Este beneficio es de la primera placa: un traspaso posterior entre particulares ya no lo lleva.",
      },
      { type: "h2", id: "requisitos", text: "Requisitos y documentos que sostienen el beneficio" },
      {
        type: "ul",
        items: [
          "Que el vehículo sea efectivamente híbrido (tecnología híbrida verificable, no solo una versión con el nombre parecido).",
          "Constancia del fabricante que acredite la condición híbrida de la unidad.",
          "Declaración aduanera clasificada como híbrido desde la DUA, con la Ley 103-13 indicada al agente aduanal.",
          "Liquidación de aduana revisada antes del pago: arancel e ITBIS con la reducción aplicada.",
          "Para la primera placa: expediente depositado en el Departamento de Vehículos de Motor de la DGII, en vez de la solicitud en línea.",
          "Que el vehículo cumpla las reglas generales de importación vigentes (antigüedad admitida, guía izquierda y las demás condiciones que apliquen).",
        ],
      },
      { type: "h2", id: "ejemplo", text: "Un ejemplo ilustrativo (no una promesa)" },
      {
        type: "p",
        text: "Para dimensionar el beneficio, piensa en un híbrido cuyo cálculo de primera placa, sin la ley, se haría sobre el 100 % de su valor CIF. Con la Ley 103-13 aplicada correctamente, tanto los tributos de la liquidación de aduana como el cálculo de la primera placa trabajan sobre la base reducida a la mitad. En vehículos de valor medio, la diferencia entre aplicar la ley dos veces, aplicarla una sola vez o no aplicarla puede representar una suma importante del costo total puesto en el país. Las cifras exactas dependen del CIF, la tasa de cambio y la liquidación oficial de cada caso: cualquier número cerrado que te prometan sin ver la liquidación es una adivinanza, no una cotización. En Valcron calculamos el escenario de cada unidad con sus documentos reales antes de que decidas.",
      },
      { type: "h2", id: "errores", text: "Errores que hacen perder el beneficio" },
      {
        type: "ol",
        items: [
          "Declarar el vehículo como gasolina en la DUA: se pierde la mitad de aduana completa.",
          "No incluir la constancia del fabricante en el expediente de importación.",
          "Pagar la liquidación sin revisarla, descubriendo el error cuando ya no hay corrección ordinaria.",
          "Pedir la primera placa por la solicitud en línea de la DGII: cobra el 100 % del CIF.",
          "Asumir que el beneficio aplica también a traspasos futuros: es solo de la primera placa.",
        ],
      },
      {
        type: "callout",
        title: "Cómo lo manejamos en un encargo",
        text: "Cuando un cliente importa un híbrido por encargo con Valcron, la clasificación híbrida y la constancia del fabricante entran en el expediente desde Estados Unidos, instruimos la aplicación de la Ley 103-13 en la liquidación y verificamos los renglones antes del pago; al venderse, la primera placa se gestiona por depósito de documentos en la DGII. El proceso completo está en la [guía de importación por encargo](/guias/importacion-por-encargo).",
      },
      {
        type: "p",
        text: "Si estás evaluando un híbrido en subasta, combina esta guía con el panorama general de [vehículos híbridos en República Dominicana](/blog/vehiculos-hibridos-republica-dominicana) y con la [guía de costo total de importación](/guias/calcular-costo-total-importar-vehiculo). Y recuerda: esta página explica el mecanismo según la ley y la práctica del trámite; la aplicación final la determinan la DGA y la DGII en cada expediente.",
      },
    ],
    faq: [
      {
        question: "¿La reducción del 50 % se aplica una sola vez?",
        answer:
          "No. Se aplica en dos momentos: en la liquidación de aduana al importar (incluido el ITBIS de importación, según el Art. 3) y otra vez en el cálculo de la primera placa en la DGII.",
      },
      {
        question: "¿Puedo pedir la primera placa en línea y que aplique la Ley 103-13?",
        answer:
          "La solicitud en línea cobra el 100 % del CIF. Para que la primera placa salga con la reducción, el trámite se hace por depósito de documentos en el Departamento de Vehículos de Motor de la DGII.",
      },
      {
        question: "¿Qué documento prueba que el vehículo es híbrido?",
        answer:
          "La constancia del fabricante que acredita la tecnología híbrida de la unidad. Debe formar parte del expediente desde la importación.",
      },
      {
        question: "¿El beneficio pasa al siguiente dueño si vendo el vehículo?",
        answer:
          "No. La reducción de placa es de la primera placa. Un traspaso posterior no lleva el beneficio.",
      },
    ],
    related: [
      { kind: "guide", slug: "importacion-por-encargo" },
      { kind: "blog", slug: "vehiculos-hibridos-republica-dominicana" },
      { kind: "guide", slug: "calcular-costo-total-importar-vehiculo" },
    ],
    cta: { href: "/importacion", label: "Cotizar un híbrido por encargo" },
  },
];
