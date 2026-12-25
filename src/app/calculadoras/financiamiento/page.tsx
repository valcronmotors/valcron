import { Suspense } from "react";
import { CalendarClock, Landmark, Wallet } from "lucide-react";
import { FinanceForm } from "@/components/public/FinanceForm";
import { PageContainer } from "@/components/public/layout";
import { PageHero } from "@/components/public/PageHero";
import { TrustStrip } from "@/components/public/TrustStrip";
import { PAGE_HERO_ALTS, PAGE_HERO_IMAGES } from "@/lib/hero-media";
import { SITE } from "@/lib/site";
import { publicPageMetadata } from "@/lib/seo";

export const metadata = publicPageMetadata({
  title: "Calculadora de financiamiento",
  description: `Estima una cuota ilustrativa de financiamiento con ${SITE.shortName}. No es una aprobación.`,
  path: "/calculadoras/financiamiento",
  image: {
    url: PAGE_HERO_IMAGES.financiamiento,
    alt: PAGE_HERO_ALTS.financiamiento,
  },
});

const POINTS = [
  {
    icon: Wallet,
    title: "Tu inicial",
    copy: "Parte del precio que pagas al inicio; el resto se financia.",
  },
  {
    icon: CalendarClock,
    title: "Tu plazo",
    copy: "De 1 a 7 años: a mayor plazo, menor cuota mensual.",
  },
  {
    icon: Landmark,
    title: "Aprobación bancaria",
    copy: "La cuota es ilustrativa; la aprobación corresponde al banco.",
  },
] as const;

export default function CalculadoraFinanciamientoPage() {
  return (
    <main>
      <PageHero
        kicker="Calculadoras"
        title="Financiamiento"
        subtitle="Simula inicial, plazo y cuota estimada. El resultado es ilustrativo."
        image={PAGE_HERO_IMAGES.financiamiento}
        imageAlt={PAGE_HERO_ALTS.financiamiento}
      />
      <TrustStrip />
      <section className="section-light bg-[#f7f8fa]">
        <PageContainer className="py-12 md:py-16">
          <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#c44d03]">
                Estimación
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#0b0c0e] md:text-4xl">
                Tu inicial. Tu plazo. Tu cuota.
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#3a3d42]">
                Simula en pesos y cotiza por WhatsApp. La aprobación
                corresponde al banco.
              </p>
              <ul className="mt-8 grid gap-4">
                {POINTS.map((point) => (
                  <li
                    key={point.title}
                    className="flex gap-4 border border-[#e4e6ea] bg-white p-5"
                    style={{ borderRadius: "var(--radius-card)" }}
                  >
                    <span
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: "#e85d04" }}
                      aria-hidden="true"
                    >
                      <point.icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-display text-base font-bold text-[#08090b]">
                        {point.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-[#676a70]">
                        {point.copy}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <Suspense
              fallback={
                <div
                  className="border border-[#e4e6ea] bg-white p-8 text-sm text-[#50545b]"
                  style={{ borderRadius: "var(--radius-card)" }}
                >
                  Cargando simulador...
                </div>
              }
            >
              <FinanceForm />
            </Suspense>
          </div>
        </PageContainer>
      </section>
    </main>
  );
}
