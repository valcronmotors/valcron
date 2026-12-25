import Link from "next/link";
import { Calculator } from "lucide-react";
import { PageContainer, Section, SectionHeader } from "@/components/public/layout";
import { PageHero } from "@/components/public/PageHero";
import { TrustStrip } from "@/components/public/TrustStrip";
import { PAGE_HERO_ALTS, PAGE_HERO_IMAGES } from "@/lib/hero-media";
import { SITE } from "@/lib/site";
import { publicPageMetadata } from "@/lib/seo";

export const metadata = publicPageMetadata({
  title: "Calculadora de financiamiento",
  description: `Estima la cuota de tu financiamiento con ${SITE.shortName}. No es una cifra oficial ni una aprobación bancaria.`,
  path: "/calculadoras",
  image: {
    url: PAGE_HERO_IMAGES.financiamiento,
    alt: PAGE_HERO_ALTS.financiamiento,
  },
});

const CARDS = [
  {
    href: "/calculadoras/financiamiento",
    title: "Financiamiento",
    copy: "Inicial, plazo y cuota estimada.",
  },
];

export default function CalculadorasPage() {
  return (
    <main>
      <PageHero
        kicker="Herramientas"
        title="Planifica con números de referencia"
        subtitle="Simulaciones para comparar escenarios. No sustituyen cotización ni aprobación bancaria."
        image={PAGE_HERO_IMAGES.financiamiento}
        imageAlt={PAGE_HERO_ALTS.financiamiento}
      />
      <TrustStrip />
      <Section className="section-light bg-[#f7f8fa]">
        <PageContainer>
          <SectionHeader
            kicker="Calculadoras"
            title="Elige una herramienta"
            subtitle="Los resultados son ilustrativos y pueden cambiar según tu caso."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group flex flex-col border border-[#e4e6ea] bg-white p-6 shadow-[0_10px_30px_-18px_rgba(10,42,94,0.25)] transition hover:border-[#c44d03]/50 hover:shadow-[0_24px_50px_-24px_rgba(10,42,94,0.35)] md:p-8"
                style={{ borderRadius: "var(--radius-card)" }}
              >
                <span
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: "#e85d04" }}
                  aria-hidden="true"
                >
                  <Calculator className="h-5 w-5" />
                </span>
                <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#08090b]">
                  {card.title}
                </h2>
                <p className="mt-3 flex-1 text-base text-[#676a70]">{card.copy}</p>
                <span className="btn-primary mt-6 w-full">
                  Abrir
                </span>
              </Link>
            ))}
          </div>
        </PageContainer>
      </Section>
    </main>
  );
}
