import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { FinanceForm } from "@/components/public/FinanceForm";
import { PageContainer, Section, SectionHeader } from "@/components/public/layout";
import { PageHero } from "@/components/public/PageHero";
import { VisualCaption } from "@/components/public/VisualStory";
import { EDITORIAL } from "@/lib/editorial-media";
import { SITE } from "@/lib/site";
import { publicPageMetadata } from "@/lib/seo";

export const metadata = publicPageMetadata({
  title: "Financiamiento de vehículos con bancos locales",
  description:
    "Calcula tu cuota y financia tu vehículo con bancos locales en República Dominicana. Iniciales accesibles y aprobación rápida. Valcron Motors, Santo Domingo Este.",
  path: "/financiamiento",
});

const FINANCE_STEPS = [
  {
    step: "01",
    title: "Elige tu vehículo",
    copy: "Inventario publicado o búsqueda a tu medida.",
    image: EDITORIAL.compactSuv,
  },
  {
    step: "02",
    title: "Define tu inicial",
    copy: "Ordenamos el escenario antes de hablar con el banco.",
    image: EDITORIAL.processQuote,
  },
  {
    step: "03",
    title: "Evalúa opciones",
    copy: "Plazo y cuota ilustrativa — sin tasas garantizadas.",
    image: EDITORIAL.processFinance,
  },
  {
    step: "04",
    title: "Completa el proceso",
    copy: "Con la institución financiera. La aprobación la define ella.",
    image: EDITORIAL.familySedan,
  },
] as const;

const REQUIREMENTS = [
  {
    title: "Asalariado",
    items: ["Cédula y carta de trabajo", "Comprobantes de ingreso", "Referencias según el banco"],
  },
  {
    title: "Independiente",
    items: ["Cédula y actividad económica", "Estados de cuenta recientes", "Datos del vehículo a financiar"],
  },
];

export default function FinanciamientoPage() {
  return (
    <main>
      <PageHero
        kicker="Financiamiento"
        title="Orientación con bancos locales"
        subtitle="Te ayudamos a ordenar tu caso. No prometemos aprobación ni somos prestamista."
      />

      <Section className="section-light bg-white" tight>
        <PageContainer>
          <SectionHeader
            kicker="Cómo funciona"
            title="Cuatro pasos visuales"
            subtitle={`${SITE.shortName} prepara tu compra ante bancos locales.`}
          />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {FINANCE_STEPS.map((item) => (
              <li
                key={item.step}
                className="overflow-hidden border border-[#e4e6ea] bg-[#f7f8fa]"
                style={{ borderRadius: "var(--radius-card)" }}
              >
                <div className="relative aspect-[2/1] bg-[#eef0f3]">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(max-width: 768px) 92vw, 25vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c44d03]">
                    {item.step}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#08090b]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#676a70]">{item.copy}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <VisualCaption>Orientación para financiamiento · sin aprobaciones ficticias</VisualCaption>
          </div>
        </PageContainer>
      </Section>

      <Section className="section-light bg-[#f7f8fa]" tight>
        <PageContainer>
          <div className="grid gap-4 md:grid-cols-2">
            {REQUIREMENTS.map((group) => (
              <article
                key={group.title}
                className="border border-[#e4e6ea] bg-white p-6 md:p-8"
                style={{ borderRadius: "var(--radius-card)" }}
              >
                <h3 className="font-display text-xl font-semibold text-[#08090b] md:text-2xl">
                  {group.title}
                </h3>
                <ul className="mt-5 grid gap-3 text-base text-[#676a70]">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e85d04]"
                        aria-hidden
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </PageContainer>
      </Section>

      <Section
        className="section-dark relative overflow-hidden"
      >
        {/* Azul marino de marca (no negro): el único bloque negro del
            sitio es el footer. El degradado imita el hero de /sorteo. */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundColor: "#0a2a5e",
            backgroundImage:
              "radial-gradient(44rem 24rem at 90% -10%, rgba(232,93,4,0.26), transparent 60%)",
          }}
        />
        <div className="relative">
        <PageContainer>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-14">
            <div>
              <SectionHeader
                kicker="Simulador"
                title="Calcula escenarios"
                subtitle="Cuota ilustrativa. La aprobación la define cada banco."
                tone="dark"
              />
              <Link
                href="/calculadoras/financiamiento"
                className="btn-secondary mt-8 inline-flex border-white/35 text-white md:hidden"
              >
                Abrir calculadora
              </Link>
            </div>
            <div
              className="hidden overflow-hidden md:block"
              style={{ borderRadius: "var(--radius-card)" }}
            >
              <Suspense
                fallback={
                  <div className="border border-white/10 bg-white/10 p-8 text-sm text-white/70">
                    Cargando simulador...
                  </div>
                }
              >
                <FinanceForm />
              </Suspense>
            </div>
          </div>
        </PageContainer>
        </div>
      </Section>
    </main>
  );
}
