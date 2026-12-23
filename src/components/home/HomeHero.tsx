import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { VehiclePhoto } from "@/components/shared/VehiclePhoto";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { whatsappHref } from "@/lib/site";
import { vehicleImageAlt } from "@/lib/vehicles/vehicle-formatters";
import {
  HomeImportSearch,
  type ImportSearchOptions,
} from "@/components/home/HomeImportSearch";
import type { PublicVehicle } from "@/types/vehicle";

const FALLBACK_IMAGE = "/marketing/home-hero-crv-hybrid-2025.jpg";

/**
 * Hero nuevo (Rediseño 2026-12-22, orden de Gabriel): foto real de un
 * vehículo del catálogo a todo ancho, de borde a borde, con el titular
 * encima. Visual primero, texto mínimo: titular corto, una línea, dos
 * acciones (catálogo y WhatsApp) y el buscador marca/modelo como fila
 * fina. Sin conteos ni frases de campaña anteriores.
 */
export function HomeHero({
  vehicle,
  searchOptions,
}: {
  /** Vehículo destacado vigente: su foto real manda en el hero. */
  vehicle?: PublicVehicle | null;
  searchOptions: ImportSearchOptions;
}) {
  const cover = vehicle?.images[0]?.url ?? null;

  return (
    <section
      className="relative isolate overflow-hidden bg-[#050608] text-white"
      aria-label="Portada Valcron Motors"
    >
      <div className="absolute inset-0 -z-10">
        {vehicle && cover ? (
          <VehiclePhoto
            src={cover}
            alt={vehicleImageAlt(vehicle)}
            sizes="100vw"
            priority
            className="object-cover object-center"
          />
        ) : (
          <Image
            src={FALLBACK_IMAGE}
            alt="Vehículo SUV blanco listo para importar con Valcron Motors"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        )}
        {/* Legibilidad: degradado fuerte abajo (texto) y leve arriba. */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050608] via-[#050608]/35 to-[#050608]/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050608]/55 via-transparent to-transparent" />
      </div>

      <div className="mx-auto flex min-h-[92svh] w-full max-w-[110rem] flex-col justify-end px-[var(--page-gutter)] pb-10 pt-28 sm:pb-14 lg:min-h-[88vh]">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/75 sm:text-xs">
          Valcron Motors · Santo Domingo Este
        </p>
        <h1 className="mt-4 max-w-[16ch] font-display text-[2.75rem] font-bold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
          Tu próximo vehículo.
          <span className="block text-[#3ecf6f]">Puesto en RD.</span>
        </h1>
        <p className="mt-4 max-w-[38rem] text-base leading-relaxed text-white/85 sm:text-lg">
          Lo compramos por ti en Estados Unidos y te lo entregamos con placa,
          con el costo total claro desde la primera pantalla.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="/vehiculos"
            className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#050608] transition hover:bg-white/85 sm:text-base"
          >
            Ver vehículos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={whatsappHref(
              "Hola Valcron, quiero cotizar la importación de un vehículo.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-[#128c4b] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#0e703c] sm:text-base"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            Cotizar por WhatsApp
          </a>
        </div>

        <div className="mt-7 max-w-[46rem] [&>form]:mx-0 [&>form]:mt-0">
          <HomeImportSearch options={searchOptions} />
        </div>
      </div>
    </section>
  );
}
