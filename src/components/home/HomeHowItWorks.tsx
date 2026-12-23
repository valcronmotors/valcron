import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageContainer, Section } from "@/components/public/layout";

const STEPS = [
  {
    step: "1",
    title: "Eliges tu vehículo",
    copy: "Precio fijo Buy It Now entre las unidades publicadas. Sin pujas ni sorpresas.",
  },
  {
    step: "2",
    title: "Ves el costo total",
    copy: "Cada ficha trae el desglose completo puesto en RD antes de que decidas.",
  },
  {
    step: "3",
    title: "Cotizas y apartas",
    copy: "Confirmas por WhatsApp y apartas tu unidad con el proceso por etapas.",
  },
  {
    step: "4",
    title: "Lo traemos y entregamos",
    copy: "Compramos por ti, flete de 30 a 45 días, aduana, placa y entrega en RD.",
  },
] as const;

/**
 * Resumen «Cómo funciona» en 4 pasos (Transformación 2026-12-22, Fase 1):
 * visible en la home, sin acordeón. El detalle completo vive en
 * /como-funciona (Fase 2).
 */
export function HomeHowItWorks() {
  return (
    <Section className="section-light bg-white" tight>
      <PageContainer>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a8d91]">
              Cómo funciona
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl">
              Importar con Valcron, en 4 pasos
            </h2>
          </div>
          <Link
            href="/como-funciona"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] underline-offset-4 hover:underline"
          >
            Ver el proceso completo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item) => (
            <li
              key={item.step}
              className="rounded-2xl border border-[#e8eaed] bg-[#f8f9fa] p-5"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#08090b] font-display text-sm font-bold text-white">
                {item.step}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-[#111111]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#676a70]">
                {item.copy}
              </p>
            </li>
          ))}
        </ol>
      </PageContainer>
    </Section>
  );
}
