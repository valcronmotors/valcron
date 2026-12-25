"use client";

import Link from "next/link";
import { useDisplayCurrency } from "@/components/public/CurrencyProvider";
import { VehiclePhoto } from "@/components/shared/VehiclePhoto";
import {
  buildVehicleWhatsAppUrl,
  displayVehiclePrice,
  formatPublicVehicleModel,
  vehicleImageAlt,
} from "@/lib/vehicles/vehicle-formatters";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { vehiclePath } from "@/lib/vehicles/vehicle-slugs";
import { saleDateInfo } from "@/lib/auctions/sale-date";
import {
  formatQuoteUsd,
  parseQuoteBreakdown,
} from "@/lib/vehicles/quote-breakdown";
import type { PublicVehicle } from "@/types/vehicle";

export function VehicleCard({
  vehicle,
  tone = "light",
  compact = false,
  edge = false,
}: {
  vehicle: PublicVehicle;
  tone?: "dark" | "light";
  compact?: boolean;
  /** Variante de lado a lado (catálogo /vehiculos, 2026-12-22): sin
   *  borde, sin radio ni sombra — la tarjeta llena su celda del grid
   *  sin gutter y la foto es panorámica protagonista. */
  edge?: boolean;
}) {
  const { currency } = useDisplayCurrency();
  const href = vehiclePath(vehicle.slug);
  const price = displayVehiclePrice(vehicle, currency);
  const light = tone === "light";
  const cover = vehicle.images[0]?.url;
  const year = vehicle.year ?? vehicle.ano;
  const make = (vehicle.make || vehicle.marca || "").trim();
  const model = formatPublicVehicleModel(vehicle.model || vehicle.modelo);
  const trim = (vehicle.trim || "").trim();
  // Tarjeta mínima (orden de Gabriel 2026-12-23): SOLO título (año, marca,
  // modelo y versión en una línea), precio y hora de subasta. Nada más.
  const title = [year, make, model, trim].filter(Boolean).join(" ");
  const isAuction = vehicle.listingKind === "auction";
  const sale = isAuction ? saleDateInfo(vehicle.auction?.saleDate) : null;
  // El precio de la tarjeta es el TOTAL del desglose guardado en la
  // descripción, sin etiqueta. Sin desglose válido se mantiene el precio
  // de subasta de siempre.
  const quote = isAuction ? parseQuoteBreakdown(vehicle.description) : null;
  const primaryPrice = quote ? formatQuoteUsd(quote.totalUsd) : price.primary;

  return (
    <article
      className={`vehicle-card group flex h-full flex-col overflow-hidden ${
        edge
          ? "bg-white"
          : light
            ? "border border-[#e8eaed] bg-white shadow-[0_8px_28px_rgba(8,9,11,0.04)]"
            : "gloss-panel"
      }`}
      style={{ borderRadius: edge ? 0 : "1rem" }}
    >
      <Link
        href={href}
        aria-label={`Ver detalles de ${title || "este vehículo"}`}
        className={`vehicle-card-media relative block overflow-hidden ${
          edge ? "aspect-[16/10]" : "aspect-[4/3]"
        } ${light ? "bg-[#f3f4f6]" : "bg-[#12141a]"}`}
      >
        <VehiclePhoto
          src={cover}
          alt={vehicleImageAlt(vehicle)}
          sizes={
            edge
              ? "(min-width: 1600px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              : "(min-width: 1600px) 20vw, (min-width: 1280px) 24vw, (min-width: 1024px) 31vw, (min-width: 768px) 45vw, 96vw"
          }
          className="object-cover object-center"
        />
        {/* Velo inferior suave: da profundidad a la foto y asienta la
            tarjeta sin tapar el vehículo (pulido 2026-12-25). */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/25 to-transparent"
        />
        {/* Catálogo único (Gabriel, 2026-12-25): en la MISMA lista, las
            unidades que vienen para el inventario se distinguen con la
            etiqueta «Próximo en llegar»; las disponibles no llevan
            etiqueta. */}
        {isAuction ? (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#c44d03] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_8px_20px_-6px_rgba(196,77,3,0.7)]">
            Próximo en llegar
          </span>
        ) : null}
      </Link>

      <div
        className={`flex flex-1 flex-col text-center ${compact ? "px-4 pb-4 pt-3.5" : "px-5 pb-5 pt-4"} ${
          light ? "text-[#08090b]" : "text-white"
        }`}
      >
        <h3
          className={`font-display font-bold leading-[1.12] tracking-tight ${
            compact
              ? "text-[1.25rem] sm:text-xl"
              : "text-[1.35rem] sm:text-[1.45rem]"
          }`}
        >
          <Link href={href} className="transition hover:opacity-75">
            {title || "Vehículo"}
          </Link>
        </h3>

        {primaryPrice ? (
          <p
            className={`mt-2.5 font-display font-bold tracking-tight ${
              compact ? "text-[1.35rem] sm:text-2xl" : "text-2xl"
            }`}
          >
            {primaryPrice}
          </p>
        ) : null}

        {sale && !sale.past ? (
          <p
            className={`mt-1.5 text-xs font-semibold ${
              sale.urgent
                ? "text-[#b3400f]"
                : light
                  ? "text-[#676a70]"
                  : "text-white/70"
            }`}
          >
            {sale.label}
          </p>
        ) : null}

        {/* Conversión 2026-12-22 (orden de Gabriel): la tarjeta lleva DOS
            acciones — «Ver detalles» a la ficha y «Cotizar por
            WhatsApp» precargado con ESTE vehículo. El estudio del 22-dic
            mostró que casi nadie pasaba de la lista a la ficha ni apretaba
            WhatsApp; el botón por vehículo ataca esa fuga sin obligar a
            abrir la ficha. */}
        <div className={`mt-auto flex flex-col gap-2 ${compact ? "pt-3.5" : "pt-4"}`}>
          <Link
            href={href}
            className={
              light
                ? "inline-flex min-h-[3.25rem] w-full items-center justify-center rounded-xl bg-[#08090b] px-4 text-[0.9375rem] font-bold text-white transition hover:bg-[#191919]"
                : "inline-flex min-h-[3.25rem] w-full items-center justify-center rounded-xl bg-white px-4 text-[0.9375rem] font-bold text-[#08090b] transition hover:bg-[#ececec]"
            }
          >
            Ver detalles
          </Link>
          <a
            href={buildVehicleWhatsAppUrl(vehicle)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-xl bg-[#128c4b] px-4 text-[0.9375rem] font-bold text-white transition hover:bg-[#0e703c]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Cotizar ahora
          </a>
        </div>
      </div>
    </article>
  );
}
