import Image from "next/image";
import type { ReactNode } from "react";
import { PageContainer } from "@/components/public/layout";

/**
 * Encabezado de página (tema claro de Gabriel, 2026-12-22): sin foto,
 * una banda CLARA — fondo blanco, kicker naranja, titular oscuro
 * grande, una línea de subtítulo. Con foto, el hero fotográfico de
 * siempre. El nombre del tono se conserva por compatibilidad: «light»
 * renderiza la banda clara.
 */
export function PageHero({
  kicker,
  title,
  subtitle,
  image,
  imageAlt = "",
  tone = "light",
  className = "",
  cta,
  compact = false,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
  tone?: "light" | "dark";
  className?: string;
  /** Acción principal visible en la primera pantalla, bajo el subtítulo. */
  cta?: ReactNode;
  /** Hero reducido: el contenido (p. ej. el listado de vehículos) se ve antes. */
  compact?: boolean;
}) {
  if (tone === "light" || !image) {
    return (
      <section
        className={`relative overflow-hidden border-b border-[#e8eaed] bg-white ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white via-white to-[#f7f8fa]"
          aria-hidden="true"
        />
        <PageContainer
          className={
            compact
              ? "relative pb-6 pt-8 md:pb-7 md:pt-10"
              : "relative pb-10 pt-12 md:pb-12 md:pt-16 lg:pb-14 lg:pt-[4.5rem]"
          }
        >
          <div className="max-w-[36rem] lg:max-w-[46rem]">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#c44d03]">
              {kicker}
            </p>
            <h1 className="display-xl mt-4 text-balance text-[#08090b]">{title}</h1>
            {subtitle ? (
              <p className="mt-4 max-w-[32rem] text-[length:var(--text-body-lg)] leading-[1.5] text-[#676a70]">
                {subtitle}
              </p>
            ) : null}
            {cta ? <div className="mt-6 flex flex-wrap gap-3">{cta}</div> : null}
          </div>
        </PageContainer>
      </section>
    );
  }

  return (
    <section
      className={`section-dark relative isolate min-h-[36vh] overflow-hidden md:min-h-[42vh] ${className}`}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        fetchPriority="high"
        quality={85}
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#08090b]/92 via-[#08090b]/62 to-[#08090b]/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#08090b] via-transparent to-transparent" />
      <PageContainer className="relative flex min-h-[36vh] items-end pb-10 pt-16 md:min-h-[42vh] md:pb-12 md:pt-20">
        <div className="max-w-[40rem]">
          <p className="kicker">{kicker}</p>
          <h1 className="display-xl mt-4 text-balance text-white">{title}</h1>
          {subtitle ? (
            <p className="mt-4 max-w-[36rem] text-[length:var(--text-body-lg)] leading-[1.55] text-white/75">
              {subtitle}
            </p>
          ) : null}
          {cta ? <div className="mt-6 flex flex-wrap gap-3">{cta}</div> : null}
        </div>
      </PageContainer>
    </section>
  );
}
