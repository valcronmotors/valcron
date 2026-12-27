import { Building2, Clock3, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

/**
 * Franja de confianza compartida (nivel visual de /sorteo, 2026-12-25):
 * una sola línea sobria con el dealer, la ubicación, el horario y el
 * WhatsApp. Se usa bajo el hero de la home y de las páginas internas
 * para que todo el sitio hable el mismo idioma visual.
 */
export function TrustStrip({ className = "" }: { className?: string }) {
  const iconClass = "h-5 w-5 shrink-0 text-[#c44d03]";
  return (
    <section
      className={`border-b border-[#e4e6ea] bg-white ${className}`}
      aria-label="Datos de Valcron Motors"
    >
      <div
        className="mx-auto flex w-full max-w-[var(--content-max)] flex-wrap items-center gap-x-8 gap-y-3 py-5"
        style={{ paddingInline: "var(--page-gutter)" }}
      >
        <span className="flex items-center gap-2.5 text-sm font-medium text-[#3a3d42]">
          <Building2 className={iconClass} aria-hidden="true" />
          Valcron Motors Group
        </span>
        <span className="flex items-center gap-2.5 text-sm font-medium text-[#3a3d42]">
          <MapPin className={iconClass} aria-hidden="true" />
          Santo Domingo Este
        </span>
        <span className="flex items-center gap-2.5 text-sm font-medium text-[#3a3d42]">
          <Clock3 className={iconClass} aria-hidden="true" />
          L-V 10AM-8PM · S 10AM-3PM
        </span>
        <a
          href={SITE.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2.5 text-sm font-medium text-[#3a3d42] transition hover:text-[#08090b]"
        >
          <Phone className={iconClass} aria-hidden="true" />
          WhatsApp {SITE.whatsappDisplay}
        </a>
      </div>
    </section>
  );
}
