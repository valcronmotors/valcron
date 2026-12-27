import Link from "next/link";

const STEPS = [
  {
    step: "01",
    title: "Eliges tu vehículo",
    copy: "Precio fijo y desglose completo desde la ficha.",
  },
  {
    step: "02",
    title: "Ves el costo total",
    copy: "El total puesto en RD, antes de decidir.",
  },
  {
    step: "03",
    title: "Cotizas y apartas",
    copy: "Confirmas por WhatsApp y apartas tu unidad.",
  },
  {
    step: "04",
    title: "Lo traemos y entregamos",
    copy: "Flete de 30 a 45 días, aduana, placa y entrega.",
  },
] as const;

/**
 * Franja operativa «Cómo funciona» (tema claro de Gabriel, 2026-12-22):
 * banda clara a todo ancho, numeración grande en naranja suave y una
 * línea por paso. El detalle completo vive en /como-funciona.
 */
export function HomeHowItWorks() {
  return (
    <section className="bg-[#f7f8fa] text-[#111111]" aria-label="Cómo funciona la importación con Valcron">
      <div className="mx-auto w-full max-w-[110rem] px-[var(--page-gutter)] py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#c44d03]">
              Cómo funciona
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Operación completa, en 4 pasos
            </h2>
          </div>
          <Link
            href="/como-funciona"
            className="inline-flex items-center text-sm font-bold text-[#111111] underline-offset-4 hover:underline"
          >
            Ver el proceso completo
          </Link>
        </div>
        <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item) => (
            <li key={item.step} className="border-t-2 border-[#e0e2e6] pt-5">
              <span className="font-display text-5xl font-bold leading-none tracking-tight text-[#ec752f]/45">
                {item.step}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#676a70]">
                {item.copy}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
