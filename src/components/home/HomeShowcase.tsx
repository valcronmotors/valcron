import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { VehiclePhoto } from "@/components/shared/VehiclePhoto";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { saleDateInfo } from "@/lib/auctions/sale-date";
import {
  buildVehicleWhatsAppUrl,
  displayVehiclePrice,
  formatPublicVehicleModel,
  vehicleImageAlt,
} from "@/lib/vehicles/vehicle-formatters";
import { vehiclePath } from "@/lib/vehicles/vehicle-slugs";
import {
  formatQuoteUsd,
  parseQuoteBreakdown,
} from "@/lib/vehicles/quote-breakdown";
import type { PublicVehicle } from "@/types/vehicle";

/**
 * Orden de destacados (Transformación 2026-12-22, Fase 1): primero el
 * MAYOR beneficio estimado del desglose, luego la disponibilidad más
 * cercana, y como desempate las unidades con precio publicado, menor
 * millaje, año más reciente y menor precio de compra.
 */
export function sortFeaturedVehicles(
  vehicles: PublicVehicle[],
): PublicVehicle[] {
  return [...vehicles].sort((a, b) => {
    const benefitA = parseQuoteBreakdown(a.description)?.benefitUsd ?? null;
    const benefitB = parseQuoteBreakdown(b.description)?.benefitUsd ?? null;
    if (benefitA !== benefitB) {
      if (benefitA == null) return 1;
      if (benefitB == null) return -1;
      return benefitB - benefitA;
    }

    const saleA = saleDateInfo(a.auction?.saleDate);
    const saleB = saleDateInfo(b.auction?.saleDate);
    const timeA =
      saleA && !saleA.past ? saleA.date.getTime() : Number.POSITIVE_INFINITY;
    const timeB =
      saleB && !saleB.past ? saleB.date.getTime() : Number.POSITIVE_INFINITY;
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
  });
}

/**
 * Cinta de vehículos de la home (Rediseño 2026-12-22): bandas a todo
 * ancho, de borde a borde, sin contenedor ni gutter — la foto manda y el
 * texto va encima: nombre, total puesto en RD y el par de acciones de
 * siempre («Ver desglose total» / «Cotizar por WhatsApp»).
 */
export function HomeShowcase({
  vehicles,
  error,
}: {
  vehicles: PublicVehicle[];
  error: string | null;
}) {
  if (error || vehicles.length === 0) return null;

  const large = vehicles.slice(0, 2);
  const rest = vehicles.slice(2, 8);

  return (
    <section aria-label="Vehículos destacados para importar">
      <div className="mx-auto flex w-full max-w-[110rem] flex-wrap items-end justify-between gap-3 px-[var(--page-gutter)] pb-6 pt-12 sm:pt-16">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#128c4b]">
            Destacados
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
            Listos para importar
          </h2>
        </div>
        <Link
          href="/vehiculos"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#111111] underline-offset-4 hover:underline"
        >
          Ver catálogo completo
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {large.length ? (
        <div className="grid w-full lg:grid-cols-2">
          {large.map((vehicle) => (
            <ShowcaseCard key={vehicle.id} vehicle={vehicle} large />
          ))}
        </div>
      ) : null}
      {rest.length ? (
        <div className="grid w-full sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((vehicle) => (
            <ShowcaseCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      ) : null}
    </section>
  );
}

function ShowcaseCard({
  vehicle,
  large = false,
}: {
  vehicle: PublicVehicle;
  large?: boolean;
}) {
  const year = vehicle.year ?? vehicle.ano;
  const make = (vehicle.make || vehicle.marca || "").trim();
  const model = formatPublicVehicleModel(vehicle.model || vehicle.modelo);
  const trim = (vehicle.trim || "").trim();
  const title = [year, make, model, trim].filter(Boolean).join(" ");
  const href = vehiclePath(vehicle.slug);
  const cover = vehicle.images[0]?.url;
  const quote = parseQuoteBreakdown(vehicle.description);
  const price = displayVehiclePrice(vehicle, "USD");
  const sale = saleDateInfo(vehicle.auction?.saleDate);

  return (
    <article className="group relative isolate overflow-hidden bg-[#0b0d10]">
      <Link
        href={href}
        className={`relative block w-full overflow-hidden ${
          large ? "aspect-[4/3] sm:aspect-[16/9]" : "aspect-[4/3]"
        }`}
        aria-label={`Ver desglose total de ${title || "este vehículo"}`}
      >
        <VehiclePhoto
          src={cover}
          alt={vehicleImageAlt(vehicle)}
          sizes={large ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover object-center transition duration-500 group-hover:scale-[1.04]"
        />
      </Link>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 ${large ? "p-5 sm:p-7" : "p-4 sm:p-5"}`}
      >
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <h3
            className={`font-display font-bold tracking-tight text-white ${
              large ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"
            }`}
          >
            <Link href={href} className="pointer-events-auto transition hover:opacity-80">
              {title || "Vehículo"}
            </Link>
          </h3>
          {sale && !sale.past ? (
            <p
              className={`text-xs font-semibold ${
                sale.urgent ? "text-[#ffb59d]" : "text-white/70"
              }`}
            >
              {sale.label}
            </p>
          ) : null}
        </div>
        {quote ? (
          <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2.5">
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#3ecf6f]">
              Total puesto en RD
            </span>
            <span
              className={`font-display font-bold leading-none tracking-tight text-white ${
                large ? "text-3xl sm:text-4xl" : "text-2xl"
              }`}
            >
              {formatQuoteUsd(quote.totalUsd)}
            </span>
          </p>
        ) : price.primary ? (
          <p
            className={`mt-1.5 font-display font-bold leading-none tracking-tight text-white ${
              large ? "text-3xl sm:text-4xl" : "text-2xl"
            }`}
          >
            {price.primary}
          </p>
        ) : (
          <p className="mt-1.5 text-base font-semibold text-white/85">
            Precio a consultar
          </p>
        )}
        <div className="pointer-events-auto mt-3.5 flex gap-2">
          <Link
            href={href}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg bg-white px-3 text-sm font-bold text-[#050608] transition hover:bg-white/85"
          >
            Ver desglose total
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={buildVehicleWhatsAppUrl(vehicle)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#128c4b] px-3 text-sm font-bold text-white transition hover:bg-[#0e703c]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Cotizar por WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
