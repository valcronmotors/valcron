import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { whatsappHref } from "@/lib/site";
import {
  HomeImportSearch,
  type ImportSearchOptions,
} from "@/components/home/HomeImportSearch";

const HERO_IMAGE_DESKTOP = "/marketing/hero-valcron-cr-v-hybrid.jpg";
const HERO_ALT =
  "Banner de Valcron Motors: Honda CR-V Hybrid blanca sobre panel naranja — Tu próximo vehículo, a tu manera";

/**
 * Hero (orden de Gabriel, 2026-12-22): SU banner diseñado — Honda CR-V
 * Hybrid, fondo blanco, panel diagonal naranja, titular integrado en la
 * pieza («Tu próximo vehículo. A tu manera.»). Es una pieza completa:
 * NO se le pone texto ni botones encima. Bajo el banner va una fila
 * fina y clara con las acciones (catálogo + WhatsApp general) y el
 * buscador marca/modelo. En móvil el banner se muestra COMPLETO, sin
 * recorte, a todo el ancho y con su proporción natural (corrección
 * 2026-12-22: el recorte vertical 3:4 cortaba el titular y el panel —
 * una pieza diseñada con texto integrado no se recorta). El titular
 * vive como h1 solo-lectura para accesibilidad/SEO, porque en la
 * imagen ya está impreso.
 */
export function HomeHero({
  searchOptions,
}: {
  searchOptions: ImportSearchOptions;
}) {
  return (
    <section className="bg-white" aria-label="Portada Valcron Motors">
      <h1 className="sr-only">Tu próximo vehículo. A tu manera.</h1>

      {/* Móvil: el banner completo, sin recorte — proporción natural. */}
      <div className="sm:hidden">
        <Image
          src={HERO_IMAGE_DESKTOP}
          alt={HERO_ALT}
          width={1320}
          height={743}
          priority
          sizes="100vw"
          className="h-auto w-full"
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

      {/* Fila fina de acciones + buscador, en el tema claro. En móvil
          los botones se ocultan: la barra fija inferior ya ofrece
          «Ver vehículos» y «WhatsApp» en todo momento (corrección
          2026-12-22: se veían duplicados en la misma pantalla). El
          buscador sí se queda bajo el banner en todos los tamaños.
          Pulido 2026-12-25: el buscador vive en una tarjeta blanca con
          borde y sombra suave (mismo lenguaje que /sorteo), sobre una
          banda con degradado claro. */}
      <div className="border-b border-[#e8eaed] bg-gradient-to-b from-white to-[#f7f8fa]">
        <div className="mx-auto flex w-full max-w-[110rem] flex-col gap-4 px-[var(--page-gutter)] py-5 sm:py-6 lg:flex-row lg:items-center lg:gap-8">
          <div className="hidden flex-col gap-3 sm:flex sm:flex-row sm:items-center">
            <Link href="/vehiculos" className="btn-primary">
              Ver vehículos
            </Link>
            <a
              href={whatsappHref(
                "Hola Valcron, quiero información sobre un vehículo en venta.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              Cotizar ahora
            </a>
          </div>
          <div className="min-w-0 flex-1 [&>form]:mx-0 [&>form]:mt-0 [&>form]:w-full [&>form]:max-w-none [&>form]:rounded-[0.75rem] [&>form]:border [&>form]:border-[#e4e6ea] [&>form]:bg-white [&>form]:p-3 [&>form]:shadow-[0_16px_40px_-24px_rgba(10,42,94,0.35)] lg:[&>form]:ml-auto lg:[&>form]:max-w-[46rem]">
            <HomeImportSearch options={searchOptions} />
          </div>
        </div>
      </div>
    </section>
  );
}
