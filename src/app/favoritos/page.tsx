import { PageContainer, Section, SectionHeader } from "@/components/public/layout";
import { PageHero } from "@/components/public/PageHero";
import { FavoritesClient } from "@/components/public/FavoritesClient";
import { publicPageMetadata } from "@/lib/seo";

export const metadata = publicPageMetadata({
  title: "Mis favoritos | Valcron Motors",
  description:
    "Los vehículos que guardaste en este navegador, con su costo total puesto en RD. Sin cuentas: tus favoritos viven en tu dispositivo.",
  path: "/favoritos",
});

export default function FavoritosPage() {
  return (
    <main>
      <PageHero
        kicker="Favoritos"
        title="Tus vehículos guardados"
        subtitle="Se guardan solo en este navegador, sin cuentas ni registros. Si uno se vende, te avisamos por WhatsApp cuando entre uno parecido."
      />
      <Section className="section-light bg-[#f7f8fa]" tight>
        <PageContainer>
          <SectionHeader kicker="Favoritos" title="Guardados en este dispositivo" />
          <div className="mt-8">
            <FavoritesClient />
          </div>
        </PageContainer>
      </Section>
    </main>
  );
}
