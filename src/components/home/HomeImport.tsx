import Image from "next/image";
import Link from "next/link";
import { PageContainer, Section } from "@/components/public/layout";

const steps = [
  {
    title: "Búsqueda y evaluación",
    text: "Modelo, lote y presupuesto.",
    image: "/marketing/patio-aereo-vehiculos.jpg",
    alt: "Vista aérea de miles de vehículos en un patio, fotografía ilustrativa de búsqueda de opciones",
  },
  {
    title: "Compra en Copart o IAAI",
    text: "Compramos la opción que apruebes.",
    image: "/marketing/patio-suv-subasta.jpg",
    alt: "Filas de SUV en un patio de subasta, fotografía ilustrativa de compra en subasta",
  },
  {
    title: "Transporte y flete",
    text: "Traslado en EE. UU. y embarque a RD.",
    image: "/marketing/buque-carga-puerto.jpg",
    alt: "Buque cargando contenedores en un puerto, fotografía ilustrativa del flete",
  },
  {
    title: "Llegada y entrega en RD",
    text: "Aduana, primera placa y entrega.",
    image: "/marketing/entrega-llaves-cliente.jpg",
    alt: "Entrega de llaves a un cliente en un showroom, fotografía ilustrativa de la entrega",
  },
];

export function HomeImport() {
  return (
    <Section
      className="section-light bg-[#f5f6f7]"
      id="importacion-por-encargo"
    >
      <PageContainer>
        <HomeImportContent />
      </PageContainer>
    </Section>
  );
}

/** Contenido sin el envoltorio de sección, para reusarlo en el acordeón
 *  final de la home (simplificación 2026-12-21). */
export function HomeImportContent() {
  return (
    <>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a54d1c]">
          De la búsqueda a tu entrega
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#08090b]">
          Importación por encargo
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#676a70]">
          Elige tu vehículo. Coordinamos el proceso hasta RD.
        </p>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="rounded-2xl border border-[#e4e6ea] bg-white p-5"
            >
              <Image
                src={step.image}
                alt={step.alt}
                width={800}
                height={500}
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
                className="mb-4 aspect-[16/10] w-full rounded-xl object-cover"
              />
              <span className="text-sm font-bold text-[#ec752f]">0{i + 1}</span>
              <h3 className="mt-3 font-semibold text-[#08090b]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#676a70]">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/solicitar-vehiculo"
            className="home-orange-button inline-flex min-h-12 items-center justify-center rounded-xl px-5 font-semibold"
          >
            Solicitar vehículo
          </Link>
          <Link
            href="/calculadoras/importacion"
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#d8dbe0] bg-white px-5 font-semibold text-[#08090b]"
          >
            ¿Cuánto me sale puesto en RD?
          </Link>
        </div>
        <p className="mt-3 text-xs text-[#676a70]">
          Alcance, disponibilidad y costos sujetos a cotización final.
        </p>
    </>
  );
}
