import { permanentRedirect } from "next/navigation";
import { isAuctionCatalogVehicle } from "@/lib/catalogs";
import { loadPublicVehicleById } from "@/lib/public-inventory";
import { vehiclePath } from "@/lib/vehicles/vehicle-slugs";

/**
 * Ruta retirada (Fase 1, 2026-12-18): el website es solo importación.
 * - Fichas de subasta que vivían bajo /inventario/[id] → su nueva URL
 *   /subastas/[id] (301, ningún enlace compartido se rompe).
 * - Fichas de inventario local y cualquier otra → /subastas (301).
 */
export default async function InventarioDetalleRedirect({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await loadPublicVehicleById(id);
  if (result.data && isAuctionCatalogVehicle(result.data)) {
    permanentRedirect(vehiclePath(result.data.slug));
  }
  permanentRedirect("/vehiculos");
}
