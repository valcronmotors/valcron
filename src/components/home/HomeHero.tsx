import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { whatsappHref } from "@/lib/site";
import {
  HomeImportSearch,
  type ImportSearchOptions,
} from "@/components/home/HomeImportSearch";

const HERO_IMAGE_DESKTOP = "/marketing/buque-carga-puerto.jpg";
const HERO_IMAGE_MOBILE = "/marketing/buque-carga-puerto-mobile.jpg";
const HERO_ALT =
  "Buque de carga recibiendo un contenedor en el puerto: así importa Valcron los vehículos desde Estados Unidos";

/**
 * Hero (Rediseño 2026-12-22, orden de Gabriel): la imagen dice
 * «importamos» a primera vista — buque de carga con contenedor en el
 * puerto — a todo ancho, de borde a borde. En móvil usa un recorte
 * vertical propio (3:4) pensado para portrait, no un recorte al azar.
 * Titular corto, una línea, dos acciones (catálogo y WhatsApp) y el
 * buscador marca/modelo como fila fina. Botones del sistema único
 * (btn-primary / btn-whatsapp), sin flechas.
 */
export function HomeHero({
  searchOptions,
}: {
  searchOptions: ImportSearchOptions;
}) {
  return (
    <section
      className="hero-on-dark relative isolate overflow-hidden bg-[#050608] text-white"
      aria-label="Portada Valcron Motors"
    >
      <div className="absolute inset-0 -z-10">
        {/* Móvil: recorte vertical propio. */}
        <Image
          src={HERO_IMAGE_MOBILE}
          alt={HERO_ALT}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center sm:hidden"
        />
        {/* Escritorio/tablet: foto panorámica completa. */}
        <Image
          src={HERO_IMAGE_DESKTOP}
          alt={HERO_ALT}
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-center sm:block"
        />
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
          <Link href="/vehiculos" className="btn-primary">
            Ver vehículos
          </Link>
          <a
            href={whatsappHref(
              "Hola Valcron, quiero cotizar la importación de un vehículo.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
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
