import Link from "next/link";
import { Calculator, CalendarClock, Landmark, Wallet } from "lucide-react";

const POINTS = [
  {
    icon: Wallet,
    title: "Inicial a tu medida",
    copy: "Simula la inicial que te conviene antes de decidir.",
  },
  {
    icon: CalendarClock,
    title: "Plazos de 1 a 7 años",
    copy: "Ajusta el plazo y mira tu cuota mensual al instante.",
  },
  {
    icon: Landmark,
    title: "Bancos y financieras locales",
    copy: "Te hacemos la gestión de venta con financiamiento.",
  },
] as const;

/**
 * Banda de financiamiento de la home (mejora integral 2026-12-25):
 * bloque azul marino al nivel visual de /sorteo que vende el
 * financiamiento del inventario propio y lleva directo a la
 * calculadora de financiamiento. Sustituye al antiguo teaser de
 * «servicios», que aún enlazaba a la importación para clientes.
 */
export function HomeFinancingTeaser() {
  return (
    <section
      aria-label="Financiamiento de vehículos en Valcron"
      className="relative overflow-hidden text-white"
      style={{
        backgroundColor: "#0a2a5e",
        backgroundImage:
          "radial-gradient(44rem 24rem at 90% -10%, rgba(232,93,4,0.26), transparent 60%), radial-gradient(34rem 22rem at -10% 115%, rgba(255,255,255,0.07), transparent 55%)",
      }}
    >
      <div className="mx-auto w-full max-w-[110rem] px-[var(--page-gutter)] py-14 sm:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_auto] lg:gap-14">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#ffb27a]">
              Financiamiento
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl">
              Tu próximo vehículo, con la cuota que sí puedes pagar
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
              Calcula tu inicial, tu plazo y tu cuota en menos de un minuto.
              Sin compromiso: la aprobación final la hace el banco.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              href="/calculadoras/financiamiento"
              className="inline-flex h-[3.25rem] items-center justify-center gap-2 rounded-[0.75rem] px-7 text-[0.9375rem] font-bold text-white transition hover:brightness-110"
              style={{ backgroundColor: "#e85d04" }}
            >
              <Calculator className="h-5 w-5 shrink-0" aria-hidden="true" />
              Calcular mi cuota
            </Link>
            <Link
              href="/financiamiento"
              className="inline-flex h-[3.25rem] items-center justify-center rounded-[0.75rem] border border-white/40 px-7 text-[0.9375rem] font-bold text-white transition hover:bg-white/10"
            >
              Ver financiamiento
            </Link>
          </div>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-3">
          {POINTS.map((point) => (
            <li
              key={point.title}
              className="border border-white/15 bg-white/[0.06] px-5 py-5"
              style={{ borderRadius: "var(--radius-card)" }}
            >
              <point.icon
                className="h-6 w-6"
                style={{ color: "#e85d04" }}
                aria-hidden="true"
              />
              <h3 className="mt-3 font-display text-lg font-bold tracking-tight">
                {point.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                {point.copy}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
