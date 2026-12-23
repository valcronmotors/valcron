import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageContainer, Section } from "@/components/public/layout";
import { VehiclePhoto } from "@/components/shared/VehiclePhoto";
import { EligibilityBadge } from "@/components/public/EligibilityBadge";
import { filterAuctionCatalogVehicles } from "@/lib/catalogs";
import { saleDateInfo } from "@/lib/auctions/sale-date";
import {
  auctionPurchaseLabel,
  buildVehicleWhatsAppUrl,
  displayVehiclePrice,
  formatMileage,
  formatPublicVehicleModel,
  vehicleImageAlt,
} from "@/lib/vehicles/vehicle-formatters";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { vehiclePath } from "@/lib/vehicles/vehicle-slugs";
import {
  formatQuoteUsd,
  parseQuoteBreakdown,
} from "@/lib/vehicles/quote-breakdown";
import type { PublicVehicle } from "@/types/vehicle";

/**
 * Orden de destacados (Transformación 2026-12-22, Fase 1): primero el
 * MAYOR beneficio estimado del desglose (la señal comercial que Gabriel
 * pidió vender), luego la disponibilidad más cercana, y como desempate
 * las unidades con precio publicado, menor millaje, año más reciente y
 * menor precio de compra.
 */
function compareFeatured(a: PublicVehicle, b: PublicVehicle): number {
  const benefitA = parseQuoteBreakdown(a.description)?.benefitUsd ?? null;
  const benefitB = parseQuoteBreakdown(b.description)?.benefitUsd ?? null;
  if (benefitA !== benefitB) {
    if (benefitA == null) return 1;
    if (benefitB == null) return -1;
    return benefitB - benefitA;
  }

  const saleA = saleDateInfo(a.auction?.saleDate);
  const saleB = saleDateInfo(b.auction?.saleDate);
  const timeA = saleA && !saleA.past ? saleA.date.getTime() : Number.POSITIVE_INFINITY;
  const timeB = saleB && !saleB.past ? saleB.date.getTime() : Number.POSITIVE_INFINITY;
  if (timeA !== timeB) return timeA - timeB;

  const priceA = a.pricing.auctionPriceUsd ?? 0;
  const priceB = b.pricing.auctionPriceUsd ?? 0;
  if ((priceA > 0) !== (priceB > 0)) return priceA > 0 ? -1 : 1;

  const milesA = a.mileage ?? Number.POSITIVE_INFINITY;
  const milesB = b.mileage ?? Number.POSITIVE_INFINITY;
  if (milesA !== milesB) return milesA - milesB;

  const yearA = a.year ?? a.ano ?? 0;
  const yearB = b.year ?? b.ano ?? 0;
  if (yearA !== yearB) return yearB - yearA;

  return priceA - priceB;
}

/**
 * Home — Inventario destacado: 12 vehículos de subasta ordenados por señal
 * (subasta próxima, precio, millaje), tarjeta con foto grande, sello
 * «PRECIO EN SUBASTA», precio, millaje y un solo botón a la ficha.
 */
export function HomeFeaturedList({
  vehicles,
  error,
}: {
  vehicles: PublicVehicle[];
  error: string | null;
}) {
  if (error) return null;
  const items = [...filterAuctionCatalogVehicles(vehicles)]
    .sort(compareFeatured)
    .slice(0, 12);
  if (items.length === 0) return null;

  return (
    <Section className="section-light bg-white !py-12 md:!py-16" id="inventario-destacado">
      <PageContainer wide>
        <div className="mb-8 text-center md:mb-10">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#111111] md:text-4xl">
            Inventario destacado
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((vehicle) => (
            <FeaturedCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/vehiculos"
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#08090b] px-8 text-sm font-semibold text-white transition hover:bg-[#191919]"
          >
            Ver todos los vehículos
          </Link>
          <p className="mt-4 text-sm text-[#676a70]">
            ¿No ves el que buscas?{" "}
            <Link
              href="/solicitar-vehiculo"
              className="font-semibold text-[#111111] underline-offset-4 hover:underline"
            >
              Te lo importamos por encargo
            </Link>
          </p>
        </div>
      </PageContainer>
    </Section>
  );
}

function FeaturedCard({ vehicle }: { vehicle: PublicVehicle }) {
  const price = displayVehiclePrice(vehicle, "USD");
  const year = vehicle.year ?? vehicle.ano;
  const make = (vehicle.make || vehicle.marca || "").trim();
  const model = formatPublicVehicleModel(vehicle.model || vehicle.modelo);
  const trim = (vehicle.trim || "").trim();
  const title = [year, make, model, trim].filter(Boolean).join(" ");
  const href = vehiclePath(vehicle.slug);
  const cover = vehicle.images[0]?.url;
  const mileage = formatMileage(vehicle.mileage, vehicle.mileageUnit);
  const lot = vehicle.auction?.lotNumber;
  const meta = [mileage, lot ? `Lote ${lot}` : null].filter(Boolean).join(" · ");
  const sale = saleDateInfo(vehicle.auction?.saleDate);
  const hasPrice = Boolean(price.primary) && (vehicle.pricing.auctionPriceUsd ?? 0) > 0;
  // Conversión (2026-12-21): total puesto en RD en grande, puja en pequeño.
  const quote = parseQuoteBreakdown(vehicle.description);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e8eaed] bg-white shadow-[0_8px_28px_rgba(8,9,11,0.05)]">
      <Link
        href={href}
        className="relative block aspect-[4/3] overflow-hidden bg-[#f3f4f6]"
        aria-label={`Ver desglose total de ${title || "este vehículo"}`}
      >
        <VehiclePhoto
          src={cover}
          alt={vehicleImageAlt(vehicle)}
          sizes="(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 96vw"
          className="object-cover object-center transition duration-300 group-hover:scale-[1.03]"
        />
        {hasPrice && !quote ? (
          <span className="absolute right-3 top-3 rounded-md bg-[#ec752f] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-white shadow-sm">
            Precio fijo
          </span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col px-5 py-4">
        <h3 className="font-display text-lg font-bold tracking-tight text-[#111111]">
          <Link href={href} className="transition hover:opacity-75">
            {title || "Vehículo"}
          </Link>
        </h3>
        {quote ? (
          <>
            <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#128c4b]">
              Total puesto en RD
            </p>
            <p className="mt-0.5 font-display text-[1.55rem] font-bold leading-none tracking-tight text-[#111111]">
              {formatQuoteUsd(quote.totalUsd)}
            </p>
            {quote.purchaseUsd && quote.purchaseUsd > 0 ? (
              <p className="mt-1 text-xs text-[#8a8d91]">
                {auctionPurchaseLabel(vehicle)}: {formatQuoteUsd(quote.purchaseUsd)}
              </p>
            ) : null}
          </>
        ) : hasPrice ? (
          <p className="mt-1 font-display text-[1.55rem] font-bold leading-none tracking-tight text-[#111111]">
            {price.primary}
          </p>
        ) : (
          <p className="mt-1 text-base font-semibold text-[#676a70]">
            Precio a consultar
          </p>
        )}
        {meta ? <p className="mt-1.5 text-xs font-medium text-[#8a8d91]">{meta}</p> : null}
        {sale && !sale.past ? (
          <p
            className={`mt-1.5 text-xs font-semibold ${
              sale.urgent ? "text-[#b3400f]" : "text-[#676a70]"
            }`}
          >
            {sale.label}
            {sale.urgent ? " · ¡No lo dejes pasar!" : ""}
          </p>
        ) : null}
        <div className="mt-2">
          <EligibilityBadge vehicle={vehicle} />
        </div>
        {/* Conversión 2026-12-22: mismo par de acciones que la tarjeta de
            /subastas — «Ver desglose total» y «Cotizar por WhatsApp»
            precargado con este vehículo. */}
        <div className="mt-auto flex flex-col gap-2 pt-4">
          <Link
            href={href}
            className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-[#08090b] px-4 text-sm font-semibold text-white transition hover:bg-[#191919]"
          >
            Ver desglose total
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={buildVehicleWhatsAppUrl(vehicle)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#128c4b] px-4 text-sm font-semibold text-white transition hover:bg-[#0e703c]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Cotizar por WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
