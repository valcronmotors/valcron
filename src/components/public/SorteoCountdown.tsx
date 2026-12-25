"use client";

import { useEffect, useState } from "react";

type Parts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

function partsUntil(target: Date, now: Date): Parts {
  const diffMs = target.getTime() - now.getTime();
  if (diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  const totalSeconds = Math.floor(diffMs / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    done: false,
  };
}

const UNITS: { key: keyof Omit<Parts, "done">; label: string }[] = [
  { key: "days", label: "Días" },
  { key: "hours", label: "Horas" },
  { key: "minutes", label: "Min" },
  { key: "seconds", label: "Seg" },
];

/**
 * Cuenta regresiva en vivo al sorteo en vivo de Instagram. La fecha
 * objetivo llega por props desde SORTEO_CONFIG (página /sorteo): no hay
 * ninguna fecha escrita aquí. Actualiza cada segundo; si el momento ya
 * pasó, invita a revisar el Instagram para ver los ganadores.
 */
export function SorteoCountdown({
  targetIso,
  instagramUrl,
  instagramHandle,
}: {
  targetIso: string;
  instagramUrl: string;
  instagramHandle: string;
}) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const timeout = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(id);
    };
  }, []);

  const target = new Date(targetIso);
  if (Number.isNaN(target.getTime())) return null;

  // Antes de hidratar se calcula con la hora del render (el HTML inicial
  // ya trae la cuenta); al montar, el reloj la mantiene al día cada 1 s.
  const parts = partsUntil(target, now ?? new Date());

  if (parts.done) {
    return (
      <p className="text-base font-semibold text-white" suppressHydrationWarning>
        El en vivo ya se realizó. Revisa{" "}
        <a
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="underline decoration-[#e85d04] decoration-2 underline-offset-4"
        >
          {instagramHandle}
        </a>{" "}
        para ver a los ganadores.
      </p>
    );
  }

  return (
    <div suppressHydrationWarning>
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
        El en vivo comienza en
      </p>
      <div className="mt-3 flex flex-wrap gap-2.5" role="timer" aria-label="Cuenta regresiva al sorteo en vivo">
        {UNITS.map((unit) => (
          <div
            key={unit.key}
            className="min-w-[4.5rem] border border-white/15 bg-white/[0.07] px-3 py-3 text-center"
            style={{ borderRadius: "var(--radius-card)" }}
          >
            <p className="font-display text-3xl font-bold tabular-nums leading-none text-white md:text-4xl">
              {String(parts[unit.key]).padStart(2, "0")}
            </p>
            <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60">
              {unit.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
