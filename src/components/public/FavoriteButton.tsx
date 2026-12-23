"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import {
  FAVORITES_CHANGED_EVENT,
  isFavorite,
  toggleFavorite,
} from "@/lib/favorites";
import { vehicleDisplayTitle } from "@/lib/vehicles/vehicle-formatters";
import type { PublicVehicle } from "@/types/vehicle";

/**
 * Botón de favorito (Transformación 2026-12-22, Fase 6): guarda el vehículo
 * en el navegador del visitante. Sin cuentas. En la tarjeta va como acción
 * discreta bajo los dos botones principales, que no se tocan.
 */
export function FavoriteButton({
  vehicle,
  tone = "light",
  variant = "card",
}: {
  vehicle: PublicVehicle;
  tone?: "dark" | "light";
  variant?: "card" | "detail";
}) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const sync = () => setActive(isFavorite(vehicle.id));
    sync();
    window.addEventListener(FAVORITES_CHANGED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(FAVORITES_CHANGED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [vehicle.id]);

  const onToggle = () => {
    setActive(
      toggleFavorite({
        id: vehicle.id,
        slug: vehicle.slug,
        title: vehicleDisplayTitle(vehicle),
      }),
    );
  };

  if (variant === "detail") {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={active}
        className="inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-xl border border-[#d8dbe0] px-4 text-[0.9375rem] font-bold text-[#08090b] transition hover:border-[#08090b]"
      >
        <Heart
          className={`h-4 w-4 ${active ? "fill-[#e0245e] text-[#e0245e]" : ""}`}
          aria-hidden
        />
        {active ? "Guardado en tus favoritos" : "Guardar en favoritos"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={active}
      className={`inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl px-4 text-[13px] font-semibold transition ${
        tone === "light"
          ? "text-[#676a70] hover:bg-[#f5f6f7] hover:text-[#08090b]"
          : "text-white/70 hover:bg-white/10 hover:text-white"
      }`}
    >
      <Heart
        className={`h-4 w-4 ${active ? "fill-[#e0245e] text-[#e0245e]" : ""}`}
        aria-hidden
      />
      {active ? "En tus favoritos" : "Guardar en favoritos"}
    </button>
  );
}
