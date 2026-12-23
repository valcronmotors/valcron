import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { whatsappHref } from "@/lib/site";

const CTA_IMAGE = "/marketing/transporte-portavehiculos.jpg";

/**
 * Cierre de la home (tema claro de Gabriel, 2026-12-22): banda clara
 * sobre el footer — imagen limpia de marketing a un lado y el mensaje
 * con la acción fuerte a WhatsApp al otro, sobre blanco con acento
 * naranja. Sin bloques negros: el único negro de la home es el
 * footer. La foto es SIEMPRE un activo de marketing con licencia
 * (portavehículos), nunca una foto cruda de lote del catálogo
 * (corrección 2026-12-22: la foto de Copart rompía el diseño limpio).
 */
export function HomeFinalCta() {
  return (
    <section
      className="bg-white"
      aria-label="Cotiza tu vehículo con Valcron"
    >
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[16rem] overflow-hidden sm:min-h-[20rem] lg:min-h-[26rem]">
          <Image
            src={CTA_IMAGE}
            alt="Vehículo cargándose en un camión portavehículos para su transporte"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="flex flex-col items-start justify-center px-[var(--page-gutter)] py-14 sm:py-20">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#c44d03] sm:text-xs">
            Importación por encargo
          </p>
          <h2 className="mt-4 max-w-[18ch] font-display text-4xl font-bold leading-[1.02] tracking-tight text-[#111111] sm:text-5xl lg:text-6xl">
            ¿Tienes un vehículo en mente? Lo traemos.
          </h2>
          <p className="mt-4 max-w-[36rem] text-base leading-relaxed text-[#3a3d42] sm:text-lg">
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
              className="btn-whatsapp"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              Hablar con Valcron
            </a>
            <Link href="/solicitar-vehiculo" className="btn-secondary">
              Solicitar un vehículo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
