import Link from "next/link";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { VehicleCard } from "@/components/public/VehicleCard";
import { SITE, whatsappHref } from "@/lib/site";
import type { PublicVehicle } from "@/types/vehicle";

/**
 * Banda «Disponibles ahora» (Reenfoque 2026-12-25): el website es la
 * vitrina del inventario PROPIO de Valcron. Las unidades disponibles en
 * el dealer rotan y parte del inventario vive en los clasificados, así
 * que esta banda lleva a los tres destinos reales: el catálogo del
 * sitio, SuperCarros y WhatsApp — sin prometer fichas que no estén
 * publicadas. Tema claro, acento naranja, sin bloques negros.
 */
export function HomeAvailableNow({
  vehicles = [],
}: {
  vehicles?: PublicVehicle[];
}) {
  return (
    <section aria-label="Inventario listo para entrega en Valcron" className="bg-white">
      <div className="mx-auto w-full max-w-[110rem] px-[var(--page-gutter)] pb-2 pt-12 sm:pt-16">
        <h2 className="max-w-3xl font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
          Inventario destacado
        </h2>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={whatsappHref(
              "Hola Valcron, quiero saber qué vehículos tienen disponibles ahora.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            Preguntar por WhatsApp
          </a>
          <a
            href={SITE.supercarrosDealerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Ver en SuperCarros
          </a>
          <Link
            href="/vehiculos"
            className="inline-flex items-center text-sm font-bold text-[#111111] underline-offset-4 hover:underline"
          >
            Ver el catálogo
          </Link>
        </div>
      </div>
      {/* Catálogo DE LADO A LADO también en la home (Gabriel, 2026-12-26):
          fuera del gutter, tarjetas «edge» a todo el ancho — en móvil una
          por fila ocupando la pantalla completa, con la foto 4:3 entera,
          igual que la parrilla de /vehiculos. */}
      {vehicles.length > 0 ? (
        <div className="mt-10 grid min-w-0 gap-px border-y border-[#e8eaed] bg-[#e8eaed] sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} tone="light" edge />
          ))}
        </div>
      ) : null}
    </section>
  );
}
