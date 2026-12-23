/**
 * Favoritos del visitante (Transformación 2026-12-22, Fase 6): se guardan
 * SOLO en el navegador del visitante (localStorage), sin cuentas ni datos
 * personales. Cada favorito guarda una foto mínima del vehículo (id, slug
 * y título) para poder mostrarlo aunque ya no esté publicado y ofrecer el
 * aviso por WhatsApp de «uno parecido».
 */
export type FavoriteSnapshot = {
  id: string;
  slug: string;
  title: string;
};

const STORAGE_KEY = "valcron-favoritos-v1";
export const FAVORITES_CHANGED_EVENT = "valcron-favorites-changed";

export function readFavorites(): FavoriteSnapshot[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is FavoriteSnapshot =>
        Boolean(item) &&
        typeof item === "object" &&
        typeof (item as FavoriteSnapshot).id === "string" &&
        typeof (item as FavoriteSnapshot).slug === "string" &&
        typeof (item as FavoriteSnapshot).title === "string",
    );
  } catch {
    return [];
  }
}

export function writeFavorites(favorites: FavoriteSnapshot[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    // Almacenamiento lleno o bloqueado: los favoritos simplemente no persisten.
  }
  window.dispatchEvent(new Event(FAVORITES_CHANGED_EVENT));
}

export function isFavorite(id: string) {
  return readFavorites().some((favorite) => favorite.id === id);
}

export function toggleFavorite(snapshot: FavoriteSnapshot): boolean {
  const current = readFavorites();
  const exists = current.some((favorite) => favorite.id === snapshot.id);
  writeFavorites(
    exists
      ? current.filter((favorite) => favorite.id !== snapshot.id)
      : [snapshot, ...current],
  );
  return !exists;
}

export function removeFavorite(id: string) {
  writeFavorites(readFavorites().filter((favorite) => favorite.id !== id));
}
