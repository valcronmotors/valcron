"use client";

import Link from "next/link";
import { useDisplayCurrency } from "@/components/public/CurrencyProvider";
import { VehiclePhoto } from "@/components/shared/VehiclePhoto";
import {
  auctionPurchaseLabel,
  buildVehicleWhatsAppUrl,
  displayVehiclePrice,
  formatMileage,
  formatPublicVehicleModel,
  vehicleImageAlt,
} from "@/lib/vehicles/vehicle-formatters";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { publicListingBadge } from "@/lib/vehicles/vehicle-status";
import { vehiclePath } from "@/lib/vehicles/vehicle-slugs";
import { saleDateInfo } from "@/lib/auctions/sale-date";
import {
  formatQuoteUsd,
  parseQuoteBreakdown,
} from "@/lib/vehicles/quote-breakdown";
import { EligibilityBadge } from "@/components/public/EligibilityBadge";
import { FavoriteButton } from "@/components/public/FavoriteButton";
import { SaleCountdown } from "@/components/public/SaleCountdown";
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
  const badge = publicListingBadge(vehicle);
  const href = vehiclePath(vehicle.slug);
  const price = displayVehiclePrice(vehicle, currency);
  const mileage = formatMileage(vehicle.mileage, vehicle.mileageUnit);
  const light = tone === "light";
  const cover = vehicle.images[0]?.url;
  const year = vehicle.year ?? vehicle.ano;
  const make = (vehicle.make || vehicle.marca || "").trim();
  const model = formatPublicVehicleModel(vehicle.model || vehicle.modelo);
  const title = [make, model].filter(Boolean).join(" ");
  const trim = (vehicle.trim || "").trim();
  const transmission = (vehicle.transmission || "").trim();
  const fuel = (vehicle.fuelType || "").trim();
  const drivetrain = (vehicle.drivetrain || "").trim();
  const specs = [mileage, transmission, drivetrain || fuel]
    .filter(Boolean)
    .slice(0, 3);
  const showBadge = Boolean(badge?.label);
  const isAuction = vehicle.listingKind === "auction";
  const sale = isAuction ? saleDateInfo(vehicle.auction?.saleDate) : null;
  // Conversión (2026-12-21): la tarjeta lidera con el TOTAL puesto en RD del
  // desglose guardado en la descripción; la puja queda en pequeño. Sin
  // desglose válido se mantiene el precio de subasta de siempre.
  const quote = isAuction ? parseQuoteBreakdown(vehicle.description) : null;
  const primaryPrice = quote ? formatQuoteUsd(quote.totalUsd) : price.primary;
  const secondaryPrice = quote
    ? quote.purchaseUsd && quote.purchaseUsd > 0
      ? `${auctionPurchaseLabel(vehicle)}: ${formatQuoteUsd(quote.purchaseUsd)}`
      : undefined
    : price.secondary;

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
        aria-label={`Ver desglose total de ${title || "este vehículo"}`}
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
        {showBadge ||
        (isAuction && (vehicle.pricing.auctionPriceUsd ?? 0) > 0) ||
        sale ? (
          <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
            <div className="flex min-w-0 flex-col items-start gap-1.5">
              {showBadge ? (
                <span
                  className={`rounded-md px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] ${
                    light
                      ? "bg-white/95 text-[#111111] shadow-sm ring-1 ring-black/5"
                      : "bg-black/55 text-white"
                  }`}
                >
                  {badge.label}
                </span>
              ) : null}
            </div>
            <div className="flex min-w-0 flex-col items-end gap-1.5">
              {isAuction && !quote && (vehicle.pricing.auctionPriceUsd ?? 0) > 0 ? (
                <span className="rounded-md bg-[#ec752f] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-white shadow-sm">
                  Precio fijo
                </span>
              ) : null}
              {sale ? (
                <SaleCountdown
                  saleDate={vehicle.auction?.saleDate}
                  className="rounded-md bg-black/60 px-2.5 py-1 text-right text-[11px] font-semibold leading-snug text-white shadow-sm backdrop-blur-sm"
                  urgentClassName=""
                />
              ) : null}
            </div>
          </div>
        ) : null}
      </Link>

      <div
        className={`flex flex-1 flex-col text-center ${compact ? "px-4 pb-4 pt-3.5" : "px-5 pb-5 pt-4"} ${
          light ? "text-[#08090b]" : "text-white"
        }`}
      >
        {year ? (
          <p
            className={`text-[12px] font-semibold uppercase tracking-[0.14em] ${
              light ? "text-[#8a8d91]" : "text-white/55"
            }`}
          >
            {year}
          </p>
        ) : null}

        <h3
          className={`mt-1 font-display font-bold leading-[1.12] tracking-tight ${
            compact
              ? "text-[1.25rem] sm:text-xl"
              : "text-[1.35rem] sm:text-[1.45rem]"
          }`}
        >
          <Link href={href} className="transition hover:opacity-75">
            {title || "Vehículo"}
          </Link>
        </h3>

        {trim ? (
          <p
            className={`mt-1 text-sm ${light ? "text-[#676a70]" : "text-[#d4d4d4]"}`}
          >
            {trim}
          </p>
        ) : null}

        {primaryPrice ? (
          <div className="mt-2.5">
            {quote ? (
              <p
                className={`text-[10px] font-bold uppercase tracking-[0.12em] ${
                  light ? "text-[#128c4b]" : "text-emerald-300"
                }`}
              >
                Total puesto en RD
              </p>
            ) : null}
            <p
              className={`font-display font-bold tracking-tight ${
                compact ? "text-[1.35rem] sm:text-2xl" : "text-2xl"
              } ${quote ? "mt-0.5" : ""}`}
            >
              {primaryPrice}
            </p>
            {secondaryPrice ? (
              <p
                className={`mt-0.5 text-xs ${light ? "text-[#8a8d91]" : "text-white/55"}`}
              >
                {secondaryPrice}
              </p>
            ) : null}
          </div>
        ) : null}

        {vehicle.listingKind === "auction" && vehicle.auction?.lotNumber ? (
          <p className={`mt-2 text-xs font-semibold ${light ? "text-[#676a70]" : "text-white/70"}`}>
            Lote {vehicle.auction.lotNumber}
          </p>
        ) : null}
        {isAuction ? (
          <div className="mt-2.5 flex justify-center">
            <EligibilityBadge vehicle={vehicle} />
          </div>
        ) : null}
        {specs.length ? (
          <p
            className={`mt-2 text-[11px] leading-5 ${light ? "text-[#8a8d91]" : "text-[#a8abb0]"}`}
          >
            {specs.join(" · ")}
          </p>
        ) : null}

        {/* Conversión 2026-12-22 (orden de Gabriel): la tarjeta lleva DOS
            acciones — «Ver desglose total» a la ficha y «Cotizar por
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
            Ver desglose total
          </Link>
          <a
            href={buildVehicleWhatsAppUrl(vehicle)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-xl bg-[#128c4b] px-4 text-[0.9375rem] font-bold text-white transition hover:bg-[#0e703c]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Cotizar por WhatsApp
          </a>
          <FavoriteButton vehicle={vehicle} tone={tone} />
        </div>
      </div>
    </article>
  );
}
