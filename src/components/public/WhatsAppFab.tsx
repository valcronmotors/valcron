"use client";

import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { SITE } from "@/lib/site";
import { useVehicleContactHref } from "@/components/public/VehicleContactContext";

export function WhatsAppFab() {
  const href = useVehicleContactHref();
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab group fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-4 z-50 flex items-center gap-3 lg:bottom-6 lg:right-5 xl:bottom-8 xl:right-7"
      aria-label="WhatsApp de Valcron Motors"
    >
      <span className="hidden max-w-[12rem] rounded-2xl border border-white/10 bg-[#0a0a0a]/90 px-3 py-2 text-left shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md 2xl:block">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-white">WhatsApp</span>
        <span className="mt-0.5 block text-xs text-[#d4d4d4]">{SITE.whatsappDisplay}</span>
      </span>
      {/* Conversión (2026-12-21): pastilla con TEXTO «WhatsApp» siempre
          visible — el círculo solo con icono no se entendía como contacto. */}
      <span className="relative inline-flex items-center gap-2 rounded-full bg-[#25d366] py-3 pl-4 pr-5 text-white shadow-[0_12px_32px_rgba(0,0,0,0.35)] transition duration-200 group-hover:scale-[1.03] group-hover:bg-[#1ebe5d] motion-reduce:transform-none">
        <WhatsAppIcon className="h-5 w-5 sm:h-6 sm:w-6" />
        <span className="text-sm font-bold leading-none">WhatsApp</span>
      </span>
    </a>
  );
}
