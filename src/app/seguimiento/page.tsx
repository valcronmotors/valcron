import { PageContainer, Section, SectionHeader } from "@/components/public/layout";
import { PageHero } from "@/components/public/PageHero";
import { ImportTrackingLookup } from "@/components/public/ImportTrackingLookup";
import { publicPageMetadata } from "@/lib/seo";

export const metadata = publicPageMetadata({
  title: "Sigue tu importación | Valcron Motors",
  description:
    "Escribe el código que te entregó Valcron y mira el estado de tu importación: comprado, en puerto, en tránsito, en aduana o entregado.",
  path: "/seguimiento",
});

export default function SeguimientoPage() {
  return (
    <main>
      <PageHero
        kicker="Seguimiento"
        title="¿Dónde va tu vehículo?"
        subtitle="Escribe el código de seguimiento que te entregamos al comprar y mira el estado de tu importación, paso a paso."
      />
      <Section className="section-light bg-[#f7f8fa]" tight>
        <PageContainer>
          <SectionHeader
            kicker="Tu importación"
            title="Consulta por código"
            subtitle="Sin cuentas ni contraseñas: tu código es tu llave. Si lo perdiste, escríbenos por WhatsApp."
          />
          <div className="mt-8 max-w-2xl">
            <ImportTrackingLookup />
          </div>
        </PageContainer>
      </Section>
    </main>
  );
}
