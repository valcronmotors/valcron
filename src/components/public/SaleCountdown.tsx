"use client";

import { useEffect, useState } from "react";
import { parseSaleDate, saleDateInfo } from "@/lib/auctions/sale-date";

function countdownText(target: Date, now: Date): string | null {
  const diffMs = target.getTime() - now.getTime();
  if (diffMs <= 0) return null;
  const totalMinutes = Math.floor(diffMs / 60000);
  const totalHours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (totalHours > 0) return `Faltan ${totalHours} h · ${minutes} min`;
  return `Faltan ${minutes} min`;
}

/**
 * Cuenta regresiva a la subasta (tarjetas y fichas). Muestra SOLO el tiempo
 * restante: «Faltan {horas totales} h · {minutos} min» — las horas son el total
 * restante y pueden pasar de 24 — o «Faltan {min} min» si falta menos de una
 * hora. Sin línea de fecha/hora de subasta y sin cuenta en negativo: si la
 * subasta ya pasó, no muestra nada.
 */
export function SaleCountdown({
  saleDate,
  className = "",
  urgentClassName = "text-[#b3400f]",
}: {
  saleDate: string | null | undefined;
  className?: string;
  urgentClassName?: string;
}) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const date = parseSaleDate(saleDate);
  if (!date) return null;

  // Antes de hidratar se calcula con la hora del render (el HTML inicial ya
  // trae la cuenta); al montar, el reloj la mantiene al día cada 30 s.
  const current = now ?? new Date();
  const countdown = countdownText(date, current);
  if (!countdown) return null;

  const info = saleDateInfo(saleDate, current);
  return (
    <p
      className={`${className} ${info?.urgent ? urgentClassName : ""}`}
      suppressHydrationWarning
    >
      <span className="tabular-nums">{countdown}</span>
    </p>
  );
}
