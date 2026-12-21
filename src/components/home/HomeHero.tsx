import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import { PageContainer } from "@/components/public/layout";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { whatsappHref } from "@/lib/site";
import {
  HomeImportSearch,
  type ImportSearchOptions,
} from "@/components/home/HomeImportSearch";

/**
 * Exact user-supplied campaign artwork. The full 16:9 image stays visible
 * on mobile and desktop; never crop it or overlay duplicate marketing copy.
 * Desde la Fase 1 (2026-12-18) el hero es de importación: titular de
 * importación, buscador marca/modelo y botón a la calculadora.
 */
export function HomeHero({
  searchOptions,
  stats,
}: {
  searchOptions: ImportSearchOptions;
  /** Inventario en vivo: conteo de oportunidades publicadas. */
  stats?: { count: number };
}) {
  return (
    <section
      className="section-light overflow-hidden bg-[#f7f6f2]"
      aria-label="Portada Valcron Motors"
    >
      <PageContainer className="py-3 sm:py-6 lg:py-9">
        <h1 className="sr-only">
          Importa tu vehículo desde Estados Unidos a República Dominicana —
          Valcron Motors
        </h1>
        <div className="mx-auto w-full max-w-[90rem] overflow-hidden rounded-xl bg-[#f2f0ed] shadow-[0_14px_40px_-32px_rgba(0,0,0,.25)] sm:rounded-[1.75rem]">
          <Image
            src="/marketing/home-hero-crv-hybrid-2025.jpg"
            alt="Valcron Motors Santo Domingo Este: Tu próximo vehículo. A tu manera. Honda CR-V Hybrid 2025 blanca sobre fondo naranja."
            width={1536}
            height={864}
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 95vw, 1440px"
            className="block h-auto w-full object-contain"
          />
        </div>
        <p className="mx-auto mt-4 max-w-[42rem] text-center font-display text-xl font-bold tracking-tight text-[#111111] sm:mt-6 sm:text-2xl">
          Importa tu vehículo desde EE. UU. a República Dominicana
        </p>
        <HomeImportSearch options={searchOptions} />
        <a
          href={whatsappHref(
            "Hola Valcron, quiero cotizar la importación de un vehículo.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-4 flex min-h-12 w-full max-w-[42rem] items-center justify-center gap-2 rounded-xl bg-[#128c4b] px-4 text-sm font-bold text-white transition hover:bg-[#0e703c] sm:min-h-14 sm:text-base"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          Cotizar por WhatsApp
        </a>
        <div className="mx-auto mt-4 grid w-full max-w-[42rem] grid-cols-2 gap-2.5 sm:gap-4">
          <Link
            href="/subastas"
            className="home-orange-button flex min-h-12 w-full items-center justify-center gap-1 whitespace-nowrap rounded-xl px-1.5 text-center text-sm leading-none font-bold sm:min-h-14 sm:gap-2 sm:px-4 sm:text-base"
          >
            Inventario
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
          <Link
            href="/calculadoras/importacion"
            className="home-orange-button flex min-h-12 w-full items-center justify-center gap-1 whitespace-nowrap rounded-xl px-1.5 text-center text-sm leading-none font-bold sm:min-h-14 sm:gap-2 sm:px-4 sm:text-base"
          >
            Calculadora
            <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
        {stats && stats.count > 0 ? (
          <p className="mx-auto mt-4 flex w-full max-w-[42rem] items-center justify-center gap-2 text-center text-sm font-semibold text-[#17191d]">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#128c4b] opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#128c4b]" />
            </span>
            {stats.count} oportunidades en subasta ahora
            <span className="font-bold text-[#b3540e]">
              · total puesto en RD en cada ficha
            </span>
          </p>
        ) : null}
      </PageContainer>
    </section>
  );
}
