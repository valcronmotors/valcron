import Link from "next/link";

const STEPS = [
  {
    step: "01",
    title: "Compramos en EE. UU.",
    copy: "Seleccionamos y compramos unidades para nuestro propio inventario, a nombre de Valcron.",
  },
  {
    step: "02",
    title: "Evaluación uno por uno",
    copy: "Fotos, condición, historial y costos revisados antes de que la unidad entre al inventario.",
  },
  {
    step: "03",
    title: "Transporte y aduana",
    copy: "Grúa, flete de 30 a 45 días, aduana y primera placa, gestionados por Valcron.",
  },
  {
    step: "04",
    title: "Venta en el dealer",
    copy: "La unidad se vende en Santo Domingo Este, con financiamiento disponible.",
  },
] as const;

/**
 * Franja operativa «Cómo funciona» (tema claro de Gabriel, 2026-12-22):
 * banda clara a todo ancho, numeración grande en naranja suave y una
 * línea por paso. Reenfoque 2026-12-25: el proceso ya no es importar
 * para un cliente, sino cómo Valcron compra y prepara SU inventario.
 * El detalle completo vive en /como-funciona.
 */
export function HomeHowItWorks() {
  return (
    <section className="bg-[#f7f8fa] text-[#111111]" aria-label="Cómo llega el inventario de Valcron">
      <div className="mx-auto w-full max-w-[110rem] px-[var(--page-gutter)] py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#c44d03]">
              Cómo funciona
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Así llega nuestro inventario
            </h2>
          </div>
          <Link
            href="/como-funciona"
            className="inline-flex items-center text-sm font-bold text-[#111111] underline-offset-4 hover:underline"
          >
            Ver el proceso completo
          </Link>
        </div>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item) => (
            <li
              key={item.step}
              className="border border-[#e4e6ea] bg-white p-6 shadow-[0_10px_30px_-18px_rgba(10,42,94,0.25)]"
              style={{ borderRadius: "var(--radius-card)" }}
            >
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
