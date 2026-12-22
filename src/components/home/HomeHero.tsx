import Image from "next/image";
import { PageContainer } from "@/components/public/layout";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { whatsappHref } from "@/lib/site";
import {
  HomeImportSearch,
  type ImportSearchOptions,
} from "@/components/home/HomeImportSearch";

/**
 * Exact user-supplied campaign artwork. En escritorio la imagen 16:9 se ve
 * completa; en móvil se muestra recortada más panorámica (altura reducida)
 * para que el titular y el buscador suban (Gabriel, 2026-12-21).
 * Desde la Fase 1 (2026-12-18) el hero es de importación: titular de
 * importación, buscador marca/modelo y UN solo botón «Cotizar por WhatsApp»
 * (fuera «Inventario»/«Calculadora» del hero — Gabriel, 2026-12-21).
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
            className="block h-40 w-full object-cover object-center sm:h-auto sm:object-contain"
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
        {stats && stats.count > 0 ? (
          <p className="mx-auto mt-4 flex w-full max-w-[42rem] items-center justify-center gap-2 text-center text-sm font-semibold text-[#17191d]">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#128c4b] opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#128c4b]" />
            </span>
            <span>
              {stats.count} oportunidades en subasta ahora · total puesto en RD
              en cada ficha
            </span>
          </p>
        ) : null}
      </PageContainer>
    </section>
  );
}
