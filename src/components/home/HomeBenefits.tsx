import Image from "next/image";
import { Calculator, Gavel, ShieldCheck, Ship } from "lucide-react";
import { PageContainer, Section } from "@/components/public/layout";

const BENEFITS = [
  {
    icon: Gavel,
    image: "/marketing/subasta-martillo.jpg",
    alt: "Martillo sobre su base, fotografía ilustrativa",
    title: "Precio de compra en EE. UU., sin sobreprecio",
    text: "Compramos en Copart o IAAI por ti, al precio de compra en EE. UU., sin el margen de un vehículo ya importado.",
  },
  {
    icon: Calculator,
    image: "/marketing/costo-total-calculadora.jpg",
    alt: "Calculadora, laptop y dólares sobre un escritorio, fotografía ilustrativa del costo total",
    title: "Tu costo total, antes de decidir",
    text: "Cada ficha trae la calculadora para estimar cuánto te sale el vehículo puesto en RD, con su primera placa.",
  },
  {
    icon: Ship,
    image: "/marketing/transporte-portavehiculos.jpg",
    alt: "Camión portavehículos transportando unidades importadas",
    title: "De EE. UU. a tu puerta",
    text: "Compra, flete, aduana y primera placa coordinados por Valcron hasta la entrega en República Dominicana.",
  },
  {
    icon: ShieldCheck,
    image: "/marketing/showroom-suv-premium.jpg",
    alt: "SUV premium en un showroom moderno, fotografía ilustrativa",
    title: "Dealer autorizado en RD",
    text: "Licencia de Distribuidor Importador y miembro de ADECI, con oficina en Santo Domingo Este.",
  },
] as const;

/**
 * Beneficios de importar con Valcron en tarjetas cortas y visuales, justo
 * tras las credenciales: el visitante entiende la ventaja en segundos,
 * antes de llegar a los vehículos destacados. Solo hechos del modelo de
 * negocio ya publicados en el sitio; sin cifras ni testimonios nuevos.
 */
export function HomeBenefits() {
  return (
    <Section className="section-light bg-[#f5f6f7] !py-10 md:!py-14" id="beneficios">
      <PageContainer wide>
        <div className="mb-7 text-center md:mb-9">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a54d1c]">
            Por qué importar con Valcron
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111111] md:text-4xl">
            Tú eliges el vehículo. Nosotros lo traemos.
          </h2>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit) => (
            <li
              key={benefit.title}
              className="rounded-2xl border border-[#e4e6ea] bg-white p-5"
            >
              <Image
                src={benefit.image}
                alt={benefit.alt}
                width={800}
                height={500}
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
                className="mb-4 aspect-[16/10] w-full rounded-xl object-cover"
              />
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff1e6] text-[#c75b16]">
                <benefit.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3.5 font-display text-base font-bold tracking-tight text-[#111111]">
                {benefit.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#676a70]">
                {benefit.text}
              </p>
            </li>
          ))}
        </ul>
      </PageContainer>
    </Section>
  );
}
