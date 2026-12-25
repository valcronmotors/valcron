import {
  BadgeDollarSign,
  Images,
  Receipt,
  ShieldCheck,
  Truck,
} from "lucide-react";

const CHECKS = [
  {
    icon: Images,
    title: "Fotos revisadas una por una",
    text: "Miramos la galería completa del lote antes de comprar: si el daño no es leve, el vehículo no entra.",
  },
  {
    icon: ShieldCheck,
    title: "Golpe leve confirmado",
    text: "Descartamos daño severo, techo aplastado, inundación, fuego y daño estructural.",
  },
  {
    icon: Truck,
    title: "Grúa real cotizada",
    text: "La grúa de ese patio específico a Miami, cotizada lote por lote antes de comprar. Nada de tarifas genéricas.",
  },
  {
    icon: Receipt,
    title: "Impuestos y placa calculados",
    text: "El impuesto de ese vehículo con la tabla oficial, calculado antes de cerrar la compra.",
  },
  {
    icon: BadgeDollarSign,
    title: "Precio verificado",
    text: "Comparamos el costo total contra el mercado en RD. Si la unidad no vale su precio, no entra a nuestro inventario.",
  },
];

/**
 * Concepto fijado por Gabriel (2026-12-23): el website no es una lista
 * copiada de la subasta — cada vehículo pasa una evaluación individual
 * antes de publicarse, y esta sección lo dice tal cual, entre los
 * destacados y el «cómo funciona». Presentación 2026-12-25: tarjetas
 * con distintivo de icono naranja, al nivel visual de /sorteo.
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
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {CHECKS.map((check) => (
            <li
              key={check.title}
              className="border border-[#e4e6ea] bg-white p-6 shadow-[0_10px_30px_-18px_rgba(10,42,94,0.25)]"
              style={{ borderRadius: "var(--radius-card)" }}
            >
              <span
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white"
                style={{ backgroundColor: "#e85d04" }}
                aria-hidden="true"
              >
                <check.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-base font-bold leading-snug text-[#111111]">
                {check.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#676a70]">
                {check.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
