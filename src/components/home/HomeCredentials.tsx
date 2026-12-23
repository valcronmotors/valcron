import { BadgeCheck, MapPin, Star } from "lucide-react";
import { PageContainer } from "@/components/public/layout";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { GOOGLE_BUSINESS_PROFILE } from "@/lib/valcron-trust";
import { whatsappHref } from "@/lib/site";

const CREDENTIALS = [
  "Licencia de Distribuidor Importador",
  "Miembro ADECI",
] as const;

/**
 * Franja de credenciales + línea única de mitigación (Fase 1, §1 y §4 del
 * plan 2026-12-17): la confianza se dice con credenciales verificables, y
 * quien busca un vehículo «para hoy» se captura por WhatsApp sin mantener
 * una sección de inventario local.
 */
export function HomeCredentials() {
  return (
    <section
      className="section-light border-y border-[#e8eaed] bg-white"
      aria-label="Credenciales de Valcron Motors"
    >
      <PageContainer className="py-5">
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-center">
          {CREDENTIALS.map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#17191d]"
            >
              <BadgeCheck className="h-4 w-4 shrink-0 text-[#0e703c]" aria-hidden="true" />
              {item}
            </li>
          ))}
          <li className="inline-flex items-center gap-2 text-sm font-semibold text-[#17191d]">
            <MapPin className="h-4 w-4 shrink-0 text-[#0e703c]" aria-hidden="true" />
            Santo Domingo Este
          </li>
          <li className="inline-flex items-center gap-2 text-sm font-semibold text-[#17191d]">
            <Star className="h-4 w-4 shrink-0 fill-[#f5a623] text-[#f5a623]" aria-hidden="true" />
            {GOOGLE_BUSINESS_PROFILE.rating.toFixed(1)} en Google (
            {GOOGLE_BUSINESS_PROFILE.reviewCount} reseñas)
          </li>
        </ul>
        <p className="mt-4 text-center text-sm text-[#676a70]">
          ¿Necesitas un vehículo de inmediato?{" "}
          <a
            href={whatsappHref(
              "Hola, necesito un vehículo de inmediato. ¿Qué disponibilidad local tienen?",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[#0e703c] underline-offset-4 hover:underline"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Pregunta por disponibilidad local por WhatsApp
          </a>
        </p>
      </PageContainer>
    </section>
  );
}
