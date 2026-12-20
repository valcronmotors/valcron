"use client";

import { useEffect, useState } from "react";
import { parseSaleDate, saleDateInfo } from "@/lib/auctions/sale-date";

const DAY_KEY = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "America/New_York",
});
const TIME = new Intl.DateTimeFormat("es-DO", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "America/New_York",
});

function countdownText(target: Date, now: Date): string | null {
  const diffMs = target.getTime() - now.getTime();
  if (diffMs <= 0) return null;
  const totalMinutes = Math.floor(diffMs / 60000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;
  if (days > 0) return `Faltan ${days} d · ${hours} h · ${minutes} min`;
  if (hours > 0) return `Faltan ${hours} h · ${minutes} min`;
  return `Faltan ${minutes} min`;
}

/**
 * Fecha de subasta + cuenta regresiva en vivo (tarjetas y fichas).
 * Nunca muestra una cuenta en negativo: si la subasta es hoy y la hora ya
 * pasó, muestra «Subasta en curso hoy»; si el día ya pasó, la fecha sin cuenta.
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

  // Antes de hidratar se muestra la etiqueta del servidor (sin cuenta) para
  // no desalinear el HTML inicial.
  const info = saleDateInfo(saleDate, now ?? new Date(0));
  if (!info) return null;

  if (!now) {
    const serverInfo = saleDateInfo(saleDate);
    if (!serverInfo) return null;
    return (
      <p className={`${className} ${serverInfo.urgent ? urgentClassName : ""}`}>
        {serverInfo.label}
        {serverInfo.urgent ? " · ¡No lo dejes pasar!" : ""}
      </p>
    );
  }

  const isToday = DAY_KEY.format(date) === DAY_KEY.format(now);
  const diffMs = date.getTime() - now.getTime();

  if (diffMs <= 0) {
    return (
      <p className={`${className} ${isToday ? urgentClassName : ""}`}>
        {isToday
          ? `Subasta en curso hoy · ${TIME.format(date).replace(/\s+/g, " ")}`
          : info.label}
      </p>
    );
  }

  const countdown = countdownText(date, now);
  return (
    <p className={`${className} ${info.urgent ? urgentClassName : ""}`}>
      {info.label}
      {countdown ? (
        <>
          {" · "}
          <span className="tabular-nums">{countdown}</span>
        </>
      ) : null}
      {info.urgent ? " · ¡No lo dejes pasar!" : ""}
    </p>
  );
}
