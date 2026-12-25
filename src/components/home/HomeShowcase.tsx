import Link from "next/link";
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
 * Cinta de vehículos de la home (tema claro de Gabriel, 2026-12-22):
 * bandas a todo ancho, de borde a borde, sin contenedor ni gutter —
 * tarjetas CLARAS separadas por filetes: la foto manda arriba y el
 * contenido va debajo sobre blanco (nombre, total puesto en RD y el
 * par de acciones de siempre: «Ver detalles» / «Cotizar por
 * WhatsApp»). Acento naranja en el kicker y la etiqueta del total.
 */
export function HomeShowcase({
  vehicles,
  error,
}: {
  vehicles: PublicVehicle[];
  error: string | null;
}) {
  // Reenfoque 2026-12-25: la sección «Próximos en llegar a Valcron»
  // existe aunque el catálogo esté vacío — con el inventario en
  // rotación se muestra el encabezado y el aviso de preparación, no
  // un hueco en blanco en la home.
  if (error || vehicles.length === 0) {
    return (
      <section aria-label="Próximos en llegar a Valcron" className="bg-white">
        <div className="mx-auto w-full max-w-[110rem] px-[var(--page-gutter)] pb-12 pt-4 sm:pb-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#c44d03]">
            Próximos en llegar a Valcron
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
            Vehículos evaluados
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#3a3d42]">
            Estamos preparando las próximas unidades que vienen para
            nuestro inventario. En cuanto se confirman, se publican aquí
            con su evaluación completa.
          </p>
          <div className="mt-5">
            <Link
              href="/vehiculos"
              className="inline-flex items-center text-sm font-bold text-[#111111] underline-offset-4 hover:underline"
            >
              Ver el catálogo
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const large = vehicles.slice(0, 2);
  const rest = vehicles.slice(2, 8);

  return (
    <section aria-label="Próximos en llegar a Valcron" className="bg-white">
      <div className="mx-auto flex w-full max-w-[110rem] flex-wrap items-end justify-between gap-3 px-[var(--page-gutter)] pb-6 pt-12 sm:pt-16">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#c44d03]">
            Próximos en llegar a Valcron
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
            Vehículos evaluados
          </h2>
        </div>
        <Link
          href="/vehiculos"
          className="inline-flex items-center text-sm font-bold text-[#111111] underline-offset-4 hover:underline"
        >
          Ver catálogo completo
        </Link>
      </div>

      {large.length ? (
        <div className="grid w-full gap-px border-y border-[#e8eaed] bg-[#e8eaed] lg:grid-cols-2">
          {large.map((vehicle) => (
            <ShowcaseCard key={vehicle.id} vehicle={vehicle} large />
          ))}
        </div>
      ) : null}
      {rest.length ? (
        <div className="grid w-full gap-px border-b border-[#e8eaed] bg-[#e8eaed] sm:grid-cols-2 lg:grid-cols-3">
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
    <article className="group flex h-full flex-col bg-white">
      <Link
        href={href}
        className={`relative block w-full overflow-hidden ${
          large ? "aspect-[4/3] sm:aspect-[16/9]" : "aspect-[4/3]"
        }`}
        aria-label={`Ver detalles de ${title || "este vehículo"}`}
      >
        <VehiclePhoto
          src={cover}
          alt={vehicleImageAlt(vehicle)}
          sizes={large ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover object-center transition duration-500 group-hover:scale-[1.04]"
        />
      </Link>
      <div className={`flex flex-1 flex-col ${large ? "p-5 sm:p-7" : "p-4 sm:p-5"}`}>
        <div>
          <h3
            className={`font-display font-bold tracking-tight text-[#111111] ${
              large ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"
            }`}
          >
            <Link href={href} className="transition hover:opacity-75">
              {title || "Vehículo"}
            </Link>
          </h3>
          {sale && !sale.past ? (
            <p
              className={`mt-1 text-xs font-semibold ${
                sale.urgent ? "text-[#b3401e]" : "text-[#676a70]"
              }`}
            >
              {sale.label}
            </p>
          ) : null}
        </div>
        {quote ? (
          <p className="mt-1.5">
            <span
              className={`font-display font-bold leading-none tracking-tight text-[#111111] ${
                large ? "text-3xl sm:text-4xl" : "text-2xl"
              }`}
            >
              {formatQuoteUsd(quote.totalUsd)}
            </span>
          </p>
        ) : price.primary ? (
          <p
            className={`mt-1.5 font-display font-bold leading-none tracking-tight text-[#111111] ${
              large ? "text-3xl sm:text-4xl" : "text-2xl"
            }`}
          >
            {price.primary}
          </p>
        ) : (
          <p className="mt-1.5 text-base font-semibold text-[#3a3d42]">
            Precio a consultar
          </p>
        )}
        <div className="mt-auto flex gap-2 pt-3.5">
          <Link
            href={href}
            className="inline-flex min-h-[3.25rem] flex-1 items-center justify-center rounded-xl bg-[#08090b] px-3 text-[0.9375rem] font-bold text-white transition hover:bg-[#191919]"
          >
            Ver detalles
          </Link>
          <a
            href={buildVehicleWhatsAppUrl(vehicle)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[3.25rem] flex-1 items-center justify-center gap-2 rounded-xl bg-[#128c4b] px-3 text-[0.9375rem] font-bold text-white transition hover:bg-[#0e703c]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Cotizar ahora
          </a>
        </div>
      </div>
    </article>
  );
}
