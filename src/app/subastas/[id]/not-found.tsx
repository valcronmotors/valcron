import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/public/layout";
import { VehicleCard } from "@/components/public/VehicleCard";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { loadAuctionCatalogVehicles } from "@/lib/public-inventory";
import { whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Este vehículo se vendió | Valcron Motors",
  robots: { index: false, follow: true },
};

/**
 * Ficha de un vehículo que ya salió del catálogo (vendido en subasta o lote
 * terminado): en vez del 404 genérico, el visitante ve el aviso de vendido,
 * un WhatsApp directo y vehículos similares vigentes. Los eliminados se
 * borran de la BD, así que no queda registro que consultar: la página es
 * genérica para cualquier slug inexistente de /subastas/*.
 */
export default async function SubastaNoDisponible() {
  const catalog = await loadAuctionCatalogVehicles();
  const similares = catalog.data.slice(0, 4);

  return (
    <main className="section-light bg-[#f5f6f7] py-10 text-[#08090b] lg:py-16">
      <PageContainer>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#b3400f]">
            Ya no está disponible
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Este vehículo se vendió
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#676a70]">
            El lote salió de subasta y la ficha ya no está publicada. Cada día
            entran oportunidades nuevas: escríbenos por WhatsApp y te buscamos
            uno igual o mejor, con el total puesto en RD desde el inicio.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappHref(
                "Hola Valcron, el vehículo que buscaba ya se vendió. ¿Me ayudan a encontrar uno similar?",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#128c4b] px-6 text-sm font-bold text-white transition hover:bg-[#0e703c] sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              Cotizar por WhatsApp
            </a>
            <Link
              href="/subastas"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#08090b] px-6 text-sm font-semibold text-white transition hover:bg-[#191919] sm:w-auto"
            >
              Ver subastas de hoy
            </Link>
          </div>
        </div>

        {similares.length ? (
          <section className="mt-14">
            <h2 className="text-center font-display text-2xl font-bold tracking-tight">
              Oportunidades vigentes que te pueden interesar
            </h2>
            <div className="mt-7 grid min-w-0 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {similares.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} tone="light" compact />
              ))}
            </div>
          </section>
        ) : null}
      </PageContainer>
    </main>
  );
}
