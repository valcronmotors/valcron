import { Award, BadgeCheck, Clock3, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { SITE, whatsappHref } from "@/lib/site";

/**
 * Franja de confianza (Rediseño 2026-12-22): una sola línea sobria con las
 * credenciales verificables de Valcron, integrada al diseño entre la
 * franja operativa y el cierre. Sin bloques de texto sueltos.
 */
export function HomeCredentials() {
  const items = [
    { icon: BadgeCheck, label: "Licencia de Distribuidor Importador · DGII" },
    { icon: Award, label: "Dealer asociado" },
    { icon: MapPin, label: "Santo Domingo Este" },
    { icon: Clock3, label: "L-V 10AM-8PM · S 10AM-3PM" },
  ] as const;

  return (
    <section
      className="border-b border-[#e8eaed] bg-white"
      aria-label="Credenciales de Valcron Motors"
    >
      <div className="mx-auto flex w-full max-w-[110rem] flex-wrap items-center justify-center gap-x-10 gap-y-3 px-[var(--page-gutter)] py-5 lg:justify-between">
        {items.map((item) => (
          <span
            key={item.label}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#17191d]"
          >
            <item.icon className="h-4.5 w-4.5 shrink-0 text-[#c44d03]" aria-hidden="true" />
            {item.label}
          </span>
        ))}
        <a
          href={whatsappHref(
            "Hola Valcron, quiero información sobre un vehículo en venta.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#17191d] transition hover:text-[#c44d03]"
        >
          <WhatsAppIcon className="h-4.5 w-4.5 shrink-0 text-[#128c4b]" />
          WhatsApp directo · {SITE.whatsappDisplay}
        </a>
      </div>
    </section>
  );
}
