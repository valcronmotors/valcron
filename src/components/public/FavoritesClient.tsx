"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { VehicleCard } from "@/components/public/VehicleCard";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import {
  FAVORITES_CHANGED_EVENT,
  readFavorites,
  removeFavorite,
  type FavoriteSnapshot,
} from "@/lib/favorites";
import { whatsappHref } from "@/lib/site";
import type { PublicVehicle } from "@/types/vehicle";

/**
 * Página de favoritos (Transformación 2026-12-22, Fase 6): los favoritos
 * viven en el navegador del visitante. Si el vehículo sigue publicado se
 * muestra su tarjeta viva; si ya no está, se ofrece el aviso por WhatsApp
 * para cuando entre uno parecido (el clic a wa.me ya dispara generate_lead).
 */
export function FavoritesClient() {
  const [favorites, setFavorites] = useState<FavoriteSnapshot[]>([]);
  const [liveById, setLiveById] = useState<Map<string, PublicVehicle>>(new Map());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const sync = () => setFavorites(readFavorites());
    sync();
    window.addEventListener(FAVORITES_CHANGED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(FAVORITES_CHANGED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        // La API pagina (máx. 48 por página): se traen TODAS las páginas
        // para que ningún favorito vivo se marque como no disponible.
        const map = new Map<string, PublicVehicle>();
        let page = 1;
        let totalPages = 1;
        while (page <= totalPages && page <= 6) {
          const response = await fetch(
            `/api/public/vehicles?limit=48&page=${page}`,
          );
          const payload = (await response.json()) as {
            data?: PublicVehicle[];
            pagination?: { totalPages?: number };
          };
          for (const vehicle of payload.data ?? []) map.set(vehicle.id, vehicle);
          totalPages = payload.pagination?.totalPages ?? page;
          page += 1;
        }
        if (cancelled) return;
        setLiveById(map);
        setLoaded(true);
      } catch {
        if (!cancelled) setLoaded(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!loaded) {
    return <p className="text-base text-[#676a70]">Cargando tus favoritos…</p>;
  }

  if (favorites.length === 0) {
    return (
      <div className="border border-[#e4e6ea] bg-white p-6 md:p-8" style={{ borderRadius: "var(--radius-card)" }}>
        <h2 className="font-display text-xl font-semibold tracking-tight text-[#08090b]">
          Todavía no guardaste ningún vehículo
        </h2>
        <p className="mt-2 max-w-xl text-base leading-relaxed text-[#676a70]">
          En cualquier tarjeta o ficha, toca «Guardar en favoritos» y el
          vehículo quedará aquí, en este navegador, para compararlo después.
        </p>
        <Link
          href="/vehiculos"
          className="mt-5 inline-flex items-center gap-2 bg-[#08090b] px-6 py-3.5 text-base font-semibold text-white transition hover:bg-[#1c1e22]"
          style={{ borderRadius: "var(--radius-control)" }}
        >
          Ver los vehículos
        </Link>
      </div>
    );
  }

  return (
    <div className="grid min-w-0 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {favorites.map((favorite) => {
        const live = liveById.get(favorite.id);
        if (live) {
          return <VehicleCard key={favorite.id} vehicle={live} tone="light" />;
        }
        return (
          <article
            key={favorite.id}
            className="flex flex-col border border-[#e8eaed] bg-white p-5"
            style={{ borderRadius: "1rem" }}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-lg font-bold leading-snug text-[#08090b]">
                {favorite.title}
              </h3>
              <button
                type="button"
                onClick={() => removeFavorite(favorite.id)}
                aria-label={`Quitar ${favorite.title} de favoritos`}
                className="shrink-0 rounded-full border border-[#e4e6ea] p-1.5 text-[#676a70] transition hover:border-[#08090b] hover:text-[#08090b]"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#676a70]">
              Este vehículo ya no está disponible: se vendió o salió del
              catálogo. Te avisamos cuando entre uno parecido.
            </p>
            <a
              href={whatsappHref(
                `Hola Valcron, avísenme por aquí cuando entre un vehículo parecido a este que tenía en favoritos: ${favorite.title}.`,
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#128c4b] px-4 text-sm font-semibold text-white transition hover:bg-[#0e703c]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Avísame por WhatsApp
            </a>
          </article>
        );
      })}
    </div>
  );
}
