const CHECKS = [
  {
    title: "Fotos revisadas una por una",
    text: "Miramos la galería completa del lote antes de comprar: si el daño no es leve, el vehículo no entra.",
  },
  {
    title: "Golpe leve confirmado",
    text: "Descartamos daño severo, techo aplastado, inundación, fuego y daño estructural.",
  },
  {
    title: "Grúa real cotizada",
    text: "La grúa de ese patio específico a Miami, cotizada lote por lote antes de comprar. Nada de tarifas genéricas.",
  },
  {
    title: "Impuestos y placa calculados",
    text: "El impuesto de ese vehículo con la tabla oficial, calculado antes de cerrar la compra.",
  },
  {
    title: "Precio verificado",
    text: "Comparamos el costo total contra el mercado en RD. Si la unidad no vale su precio, no entra a nuestro inventario.",
  },
];

/**
 * Concepto fijado por Gabriel (2026-12-23): el website no es una lista
 * copiada de la subasta — cada vehículo pasa una evaluación individual
 * antes de publicarse, y esta sección lo dice tal cual, entre los
 * destacados y el «cómo funciona».
 */
export function HomeEvaluation() {
  return (
    <section aria-label="Evaluación de vehículos Valcron" className="bg-white">
      <div className="mx-auto w-full max-w-[110rem] px-[var(--page-gutter)] py-14 sm:py-20">
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#c44d03]">
          Evaluación Valcron
        </p>
        <h2 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
          Cada vehículo, evaluado uno por uno
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#3a3d42]">
          Nada entra automático a nuestro inventario. Antes de comprar un
          vehículo revisamos su expediente completo, y solo pasan los que
          cumplen el estándar Valcron.
        </p>
        <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
          {CHECKS.map((check) => (
            <li key={check.title} className="border-t-2 border-[#e0e2e6] pt-4">
              <p className="flex items-start gap-1.5 font-display text-base font-bold text-[#111111]">
                <span aria-hidden className="font-bold text-[#128c4b]">
                  ✓
                </span>
                <span>{check.title}</span>
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#676a70]">
                {check.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
