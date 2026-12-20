import Image from "next/image";
import { PageContainer, Section, SectionHeader } from "@/components/public/layout";

/**
 * Esquema de pagos por etapas (Función 9 del plan 2026-12-17, texto del
 * borrador aprobado): el cliente paga el vehículo y todos los costos;
 * Valcron cobra solo su servicio de importación. Sin montos ni porcentajes
 * que no estén definidos en el modelo: cada etapa dice qué cubre y cuándo
 * se paga.
 */
export const PAYMENT_STAGES = [
  {
    image: "/marketing/suv-lazo-entrega.jpg",
    alt: "SUV nuevo con lazo de entrega en un showroom, fotografía ilustrativa de la compra del vehículo",
    title: "Etapa 1 · Autorización y compra en subasta (EE. UU.)",
    text: "Tú apruebas el monto máximo: sin tu aprobación, no se puja. Al ganar la subasta pagas el vehículo —el precio con que se gana— más los fees de la plataforma (Copart o IAAI). Recibes la liquidación oficial de la subasta como respaldo.",
  },
  {
    image: "/marketing/puerto-anochecer-buque.jpg",
    alt: "Buque portacontenedores al anochecer en un puerto, fotografía ilustrativa del flete",
    title: "Etapa 2 · Transporte y flete",
    text: "Pagas la grúa y el traslado dentro de EE. UU. hasta el puerto, y el flete marítimo a República Dominicana con su seguro. Es el costo de mover el vehículo, sin cargos ocultos.",
  },
  {
    image: "/marketing/firma-contrato-entrega.jpg",
    alt: "Firma de documentos en una oficina, fotografía ilustrativa de la gestión",
    title: "Etapa 3 · Llegada a RD: impuestos, placa y gestión",
    text: "Al llegar el vehículo pagas los impuestos que liquida la DGA (gravamen según origen, ITBIS, primera placa y marbete) y el servicio de importación de Valcron Motors. Con eso el vehículo queda nacionalizado y listo para entregar con su primera placa.",
  },
] as const;

export function PaymentStages({
  variant = "full",
  tone = "light",
  withImages = false,
}: {
  variant?: "full" | "compact";
  tone?: "light" | "dark";
  withImages?: boolean;
}) {
  const dark = tone === "dark";
  if (variant === "compact") {
    return (
      <div
        className={`grid gap-3 sm:grid-cols-3 ${
          dark ? "text-white" : "text-[#08090b]"
        }`}
      >
        {PAYMENT_STAGES.map((stage, index) => (
          <div
            key={stage.title}
            className={`rounded-2xl border p-4 ${
              dark
                ? "border-white/12 bg-white/[0.04]"
                : "border-[#e4e6ea] bg-white"
            }`}
          >
            {withImages ? (
              <Image
                src={stage.image}
                alt={stage.alt}
                width={800}
                height={500}
                sizes="(max-width: 640px) 90vw, 30vw"
                className="mb-3 aspect-[16/10] w-full rounded-xl object-cover"
              />
            ) : null}
            <p
              className={`text-xs font-bold uppercase tracking-[0.12em] ${
                dark ? "text-white/60" : "text-[#8a8d91]"
              }`}
            >
              Etapa {index + 1}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed">
              {index === 0
                ? "Apruebas el monto máximo y, al ganar, pagas el vehículo + fees de la subasta."
                : index === 1
                  ? "Pagas la grúa en EE. UU. y el flete marítimo a RD."
                  : "Al llegar: impuestos DGA, primera placa y la gestión de Valcron."}
            </p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={dark ? "text-white" : "text-[#08090b]"}>
      <ol className="grid gap-3">
        {PAYMENT_STAGES.map((stage) => (
          <li
            key={stage.title}
            className={`rounded-2xl border p-5 ${
              dark
                ? "border-white/12 bg-white/[0.04]"
                : "border-[#e4e6ea] bg-white"
            }`}
          >
            <h3 className="font-display text-lg font-bold tracking-tight">
              {stage.title}
            </h3>
            <p
              className={`mt-2 text-sm leading-relaxed ${
                dark ? "text-white/75" : "text-[#3a3d42]"
              }`}
            >
              {stage.text}
            </p>
          </li>
        ))}
      </ol>
      <p
        className={`mt-4 text-sm leading-relaxed ${
          dark ? "text-white/75" : "text-[#3a3d42]"
        }`}
      >
        <strong className="font-semibold">Lo que nunca pagas:</strong> cargos
        que no estén en tu cotización aprobada. Si un costo cambia, se te avisa
        antes, no después.
      </p>
    </div>
  );
}

export function PaymentStagesSection() {
  return (
    <Section className="section-light bg-[#f7f8fa]">
      <PageContainer>
        <SectionHeader
          kicker="Pagos por etapas"
          title="Así pagas tu importación, por etapas"
          subtitle="Sin pagos a ciegas: cada etapa se paga cuando toca y cubre exactamente lo que dice."
        />
        <div className="mt-8">
          <PaymentStages variant="compact" withImages />
        </div>
      </PageContainer>
    </Section>
  );
}
