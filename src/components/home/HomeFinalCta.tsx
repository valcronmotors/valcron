import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { VehiclePhoto } from "@/components/shared/VehiclePhoto";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { whatsappHref } from "@/lib/site";
import { vehicleImageAlt } from "@/lib/vehicles/vehicle-formatters";
import type { PublicVehicle } from "@/types/vehicle";

const FALLBACK_IMAGE = "/marketing/transporte-portavehiculos.jpg";

/**
 * Cierre de la home (Rediseño 2026-12-22): imagen a todo ancho, de borde
 * a borde, con un solo mensaje y la acción fuerte a WhatsApp. Sin
 * mascota ni bloques de texto: la operación se vende sola.
 */
export function HomeFinalCta({ vehicle }: { vehicle?: PublicVehicle | null }) {
  const cover = vehicle?.images[0]?.url ?? null;

  return (
    <section
      className="relative isolate overflow-hidden bg-[#050608] text-white"
      aria-label="Cotiza tu vehículo con Valcron"
    >
      <div className="absolute inset-0 -z-10">
        {vehicle && cover ? (
          <VehiclePhoto
            src={cover}
            alt={vehicleImageAlt(vehicle)}
            sizes="100vw"
            className="object-cover object-center"
          />
        ) : (
          <Image
            src={FALLBACK_IMAGE}
            alt="Camión portavehículos transportando unidades importadas"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        )}
        <div className="absolute inset-0 bg-[#050608]/72" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050608]/60 via-transparent to-[#050608]/40" />
      </div>

      <div className="mx-auto flex w-full max-w-[110rem] flex-col items-start px-[var(--page-gutter)] py-20 sm:py-28">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/75 sm:text-xs">
          Importación por encargo
        </p>
        <h2 className="mt-4 max-w-[18ch] font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
          ¿Tienes un vehículo en mente? Lo traemos.
        </h2>
        <p className="mt-4 max-w-[36rem] text-base leading-relaxed text-white/85 sm:text-lg">
          Dinos el modelo y tu presupuesto. Lo ubicamos en Estados Unidos, lo
          compramos por ti y te lo entregamos en República Dominicana.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={whatsappHref(
              "Hola Valcron, tengo un vehículo en mente y quiero cotizar su importación.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-[#128c4b] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#0e703c] sm:text-base"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            Hablar con Valcron
          </a>
          <Link
            href="/solicitar-vehiculo"
            className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-white/40 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10 sm:text-base"
          >
            Solicitar un vehículo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
