import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { whatsappHref } from "@/lib/site";
import {
  HomeImportSearch,
  type ImportSearchOptions,
} from "@/components/home/HomeImportSearch";

const HERO_IMAGE_DESKTOP = "/marketing/hero-valcron-cr-v-hybrid.jpg";
const HERO_IMAGE_MOBILE = "/marketing/hero-valcron-cr-v-hybrid-mobile.jpg";
const HERO_ALT =
  "Banner de Valcron Motors: Honda CR-V Hybrid blanca sobre panel naranja — Tu próximo vehículo, a tu manera";

/**
 * Hero (orden de Gabriel, 2026-12-22): SU banner diseñado — Honda CR-V
 * Hybrid, fondo blanco, panel diagonal naranja, titular integrado en la
 * pieza («Tu próximo vehículo. A tu manera.»). Es una pieza completa:
 * NO se le pone texto ni botones encima. Bajo el banner va una fila
 * fina y clara con las acciones (catálogo + WhatsApp general) y el
 * buscador marca/modelo. En móvil se usa un recorte vertical propio
 * (3:4) centrado en el vehículo y el panel naranja. El titular vive
 * como h1 solo-lectura para accesibilidad/SEO, porque en la imagen ya
 * está impreso.
 */
export function HomeHero({
  searchOptions,
}: {
  searchOptions: ImportSearchOptions;
}) {
  return (
    <section className="bg-white" aria-label="Portada Valcron Motors">
      <h1 className="sr-only">Tu próximo vehículo. A tu manera.</h1>

      {/* Móvil: recorte vertical propio del banner. */}
      <div className="relative aspect-[3/4] w-full sm:hidden">
        <Image
          src={HERO_IMAGE_MOBILE}
          alt={HERO_ALT}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      {/* Escritorio/tablet: el banner completo, de borde a borde. */}
      <div className="relative hidden aspect-[16/9] w-full sm:block">
        <Image
          src={HERO_IMAGE_DESKTOP}
          alt={HERO_ALT}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Fila fina de acciones + buscador, en el tema claro. */}
      <div className="border-b border-[#e8eaed] bg-white">
        <div className="mx-auto flex w-full max-w-[110rem] flex-col gap-4 px-[var(--page-gutter)] py-5 sm:py-6 lg:flex-row lg:items-center lg:gap-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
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
          <div className="min-w-0 flex-1 [&>form]:mx-0 [&>form]:mt-0 lg:[&>form]:ml-auto">
            <HomeImportSearch options={searchOptions} />
          </div>
        </div>
      </div>
    </section>
  );
}
