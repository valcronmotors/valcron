import Image from "next/image";
import Link from "next/link";

/**
 * Banda promocional del SORTEO en la home (mejora integral 2026-12-25).
 *
 * CONSTANTES ESPEJO: la fuente única del sorteo es SORTEO_CONFIG en
 * src/app/sorteo/page.tsx (premios, fechas y cuenta regresiva viven
 * ahí). Esta banda solo refleja el gancho y la fecha de cierre para
 * enlazar a /sorteo; si cambia el sorteo, se actualiza SORTEO_CONFIG
 * y se revisa esta banda.
 *
 * Visibilidad: solo hasta el cierre del sorteo (fin del domingo
 * 10 de enero de 2027, hora de RD). Después la banda desaparece sola
 * de la home (la página sigue en ISR de 60 s). Además, `visible`
 * ESPEJA el interruptor `visible` de SORTEO_CONFIG: mientras sea
 * false la banda no se renderiza (la página /sorteo está oculta).
 */
const SORTEO_BAND = {
  /** Espejo de SORTEO_CONFIG.visible: mantener ambos en el mismo valor. */
  visible: false,
  totalAmount: "RD$17,000",
  drawLine: "Sorteo en vivo: domingo 10 de enero de 2027",
  /** Fin del día del sorteo en RD (UTC-4): la banda se apaga al pasar. */
  visibleUntilIso: "2027-01-11T00:00:00-04:00",
  image: "/sorteo/anuncio-sorteo.jpg",
} as const;

export function HomeSorteoBand() {
  if (!SORTEO_BAND.visible) {
    return null;
  }

  // Componente de servidor con ISR (la home revalida cada 60 s): la
  // fecha se evalúa al renderizar en el servidor, no en el cliente.
  // eslint-disable-next-line react-hooks/purity
  if (Date.now() >= new Date(SORTEO_BAND.visibleUntilIso).getTime()) {
    return null;
  }

  return (
    <section
      aria-label="Sorteo de combustible de Valcron Motors"
      className="relative overflow-hidden text-white"
      style={{
        backgroundColor: "#0a2a5e",
        backgroundImage:
          "radial-gradient(40rem 20rem at 88% -20%, rgba(232,93,4,0.30), transparent 60%), radial-gradient(30rem 18rem at -8% 120%, rgba(255,255,255,0.08), transparent 55%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[110rem] flex-col items-start gap-6 px-[var(--page-gutter)] py-10 sm:py-12 lg:flex-row lg:items-center lg:gap-10">
        <div className="hidden w-24 shrink-0 sm:block lg:w-28">
          <div
            className="overflow-hidden shadow-[0_24px_50px_-20px_rgba(0,0,0,0.65)] ring-1 ring-white/25 lg:rotate-2"
            style={{ borderRadius: "var(--radius-card)" }}
          >
            <Image
              src={SORTEO_BAND.image}
              alt="Anuncio oficial del sorteo de Valcron Motors: RD$17,000 en combustible en 3 premios"
              width={1080}
              height={1920}
              sizes="(min-width: 1024px) 112px, 96px"
              className="h-auto w-full"
            />
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#ffb27a]">
            Sorteo Valcron
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
            {SORTEO_BAND.totalAmount}{" "}
            <span style={{ color: "#e85d04" }}>en combustible</span>
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-white/85">
            3 premios, 3 ganadores. Sigue a @valcronmotorsgroup y regístrate
            gratis. {SORTEO_BAND.drawLine} por Instagram.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
          <Link
            href="/sorteo"
            className="inline-flex h-[3.25rem] items-center justify-center rounded-[0.75rem] px-7 text-[0.9375rem] font-bold text-white transition hover:brightness-110"
            style={{ backgroundColor: "#e85d04" }}
          >
            Quiero participar
          </Link>
          <Link
            href="/sorteo"
            className="inline-flex h-[3.25rem] items-center justify-center rounded-[0.75rem] border border-white/40 px-7 text-[0.9375rem] font-bold text-white transition hover:bg-white/10"
          >
            Ver el sorteo
          </Link>
        </div>
      </div>
    </section>
  );
}
