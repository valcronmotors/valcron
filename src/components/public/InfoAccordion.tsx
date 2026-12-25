"use client";

import { useState, type ReactNode } from "react";

export interface InfoAccordionItem {
  title: string;
  content: ReactNode;
}

/**
 * Acordeón genérico para los bloques largos de información (proceso, guías,
 * FAQ): todo colapsado por defecto al final de la página, para que la acción
 * principal y los vehículos manden en la primera pantalla — el patrón de
 * Copart/IAAI (simplificación 2026-12-21). Un solo ítem abierto a la vez.
 * El contenido puede ser cualquier ReactNode renderizado en el servidor.
 */
export function InfoAccordion({
  items,
  tone = "light",
}: {
  items: InfoAccordionItem[];
  tone?: "dark" | "light";
}) {
  const [open, setOpen] = useState(-1);
  const light = tone === "light";

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const active = open === index;
        return (
          <div
            key={item.title}
            className={`overflow-hidden border ${
              light ? "border-[#e4e6ea] bg-white" : "border-white/12 bg-white/[0.04]"
            }`}
            style={{ borderRadius: "var(--radius-card)" }}
          >
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-6"
              aria-expanded={active}
              onClick={() => setOpen(active ? -1 : index)}
            >
              <span
                className={`text-base font-semibold leading-snug md:text-lg ${
                  light ? "text-[#08090b]" : "text-white"
                }`}
              >
                {item.title}
              </span>
              <span
                className="shrink-0 text-2xl font-light leading-none text-[#c44d03]"
                aria-hidden="true"
              >
                {active ? "−" : "+"}
              </span>
            </button>
            {active ? (
              <div
                className={`border-t px-5 py-5 md:px-6 ${
                  light ? "border-[#eef0f3]" : "border-white/10"
                }`}
              >
                {item.content}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
