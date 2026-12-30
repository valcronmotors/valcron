"use client";

import Link from "next/link";
import { CurrencySwitch, useDisplayCurrency } from "@/components/public/CurrencyProvider";
import { QuoteForm } from "@/components/public/QuoteForm";
import { FinanceSimulator } from "@/components/public/FinanceSimulator";
import { VehicleContact } from "@/components/public/VehicleContactContext";
import { VehicleCard } from "@/components/public/VehicleCard";
import { VehicleGallery } from "@/components/public/VehicleGallery";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import {
  buildVehicleWhatsAppUrl,
  buildVehicleHistoryWhatsAppUrl,
  displayVehiclePrice,
  formatMileage,
  formatPublicVehicleModel,
  vehicleDisplayTitle,
  vehicleImageAlt,
  visibleVehicleSpecs,
  type VinDerivedSpecs,
} from "@/lib/vehicles/vehicle-formatters";
import { AUCTION_PRICE_NOTE } from "@/lib/auction-price";
import { SITE } from "@/lib/site";
import { publicListingBadge, publicVehicleInquiryLabel } from "@/lib/vehicles/vehicle-status";
import {
  AUCTION_QUOTE_PREFILL,
  auctionPublicPriceDisclaimer,
} from "@/lib/public-price-mode";
import { importCalculatorHref } from "@/lib/auctions/calculator-link";
import {
  formatQuoteUsd,
  parseQuoteBreakdown,
} from "@/lib/vehicles/quote-breakdown";
import { FavoriteButton } from "@/components/public/FavoriteButton";
import { VehicleImportGuide } from "@/components/public/VehicleImportGuide";
import { saleDateInfo } from "@/lib/auctions/sale-date";
import type { PublicVehicle } from "@/types/vehicle";

export function PublicVehicleDetail({
  vehicle,
  similar = [],
  auctionRunAndDrive = false,
  vinSpecs = null,
}: {
  vehicle: PublicVehicle;
  similar?: PublicVehicle[];
  auctionRunAndDrive?: boolean;
  vinSpecs?: VinDerivedSpecs | null;
}) {
  const { currency } = useDisplayCurrency();
  const photos = vehicle.images.length
    ? vehicle.images.map((image, index) => ({
        url: image.url,
        alt: image.alt || vehicleImageAlt(vehicle, index),
      }))
    : vehicle.fotosUrls.map((url, index) => ({ url, alt: vehicleImageAlt(vehicle, index) }));
  const title = vehicleDisplayTitle(vehicle);
  const badge = publicListingBadge(vehicle);
  const whatsapp = buildVehicleWhatsAppUrl(vehicle);
  const historyWhatsapp = buildVehicleHistoryWhatsAppUrl(vehicle);
  const specs = visibleVehicleSpecs(vehicle, vinSpecs);
  const price = displayVehiclePrice(vehicle, currency);
  const features = (vehicle.features ?? []).map((item) => item.trim()).filter(Boolean);
  const description = vehicle.description?.replace(/Tipo de título por confirmar\.?\s*/gi, "").trim() || null;
  const sold = vehicle.availability === "sold";
  const year = vehicle.year || vehicle.ano;
  const make = vehicle.make || vehicle.marca;
  const model = formatPublicVehicleModel(vehicle.model || vehicle.modelo);
  const mileage = formatMileage(vehicle.mileage, vehicle.mileageUnit);
  const financeAmount = Math.round(vehicle.pricing.usdPrice || vehicle.precioVentaUsd || 0);
  const dealer = vehicle.listingKind === "dealer";
  const auctionListing = vehicle.listingKind === "auction" || vehicle.availability === "auction";
  const priceMode = vehicle.pricing.publicPriceMode ?? (auctionListing ? "contact" : "fixed");
  const priceNote = auctionListing ? auctionPublicPriceDisclaimer(priceMode) : null;
  const hasAuctionPrice = Boolean(vehicle.pricing.auctionPriceUsd && vehicle.pricing.auctionPriceUsd > 0);
  const canFinance = !sold && financeAmount > 0 && dealer;
  const primaryCta = publicVehicleInquiryLabel(vehicle);
  const highlightSpecs = [
    { label: "Kilometraje", value: mileage },
    { label: "Transmisión", value: vehicle.transmission?.trim() || null },
    { label: "Tracción", value: vehicle.drivetrain?.trim() || null },
    { label: "Combustible", value: vehicle.fuelType?.trim() || null },
    { label: "Motor", value: vehicle.engine?.trim() || null },
    { label: "Exterior", value: vehicle.exteriorColor?.trim() || null },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value));

  // Conversión (2026-12-21): la ficha lidera con el desglose y el TOTAL
  // guardado en la descripción; el WhatsApp va justo debajo
  // del total. Sin desglose válido se mantiene el precio de subasta.
  const quote = auctionListing ? parseQuoteBreakdown(description) : null;
  const towLine = quote?.lines.find((line) => line.key === "tow") ?? null;
  const taxesLine = quote?.lines.find((line) => line.key === "taxes") ?? null;
  // Estilo de tarjeta (orden de Gabriel 2026-12-23): la ficha abre igual que
  // la tarjeta — título, hora de subasta («Disponible hasta…») y precio, sin
  // lote, sin insignias, sin chips y sin etiquetas sobre el precio.
  const sale = auctionListing ? saleDateInfo(vehicle.auction?.saleDate) : null;

  if (auctionListing) return (
    <article className="section-light bg-[#f5f6f7] py-6 text-[#08090b] lg:py-12">
      <VehicleContact href={whatsapp} />
      <div className="mx-auto w-full max-w-[var(--content-max)] min-w-0 px-[var(--page-gutter)]">
        <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(20rem,0.95fr)] lg:items-start lg:gap-10">
          <VehicleGallery photos={photos} title={title} />
          <aside className="min-w-0 rounded-2xl border border-[#e8eaed] bg-white p-5 sm:p-6">
            <h1 className="break-words text-3xl font-bold tracking-tight">{title}</h1>
            {sale && !sale.past ? (
              <p
                className={`mt-2 text-sm font-semibold ${
                  sale.urgent ? "text-[#b3400f]" : "text-[#676a70]"
                }`}
              >
                {sale.label}
              </p>
            ) : null}
            {quote ? (
              <>
                <p className="mt-3 text-3xl font-bold tracking-tight">
                  {formatQuoteUsd(quote.totalUsd)}
                </p>
                {/* Conversión 2026-12-22 (orden de Gabriel): WhatsApp ARRIBA,
                    pegado al total, sin tener que bajar por todo el desglose
                    para encontrarlo. Es el ÚNICO «Cotizar ahora» de
                    la ficha: Gabriel pidió eliminar el botón duplicado del
                    cierre (2026-12-22). */}
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-xl bg-[#128c4b] px-4 text-center text-[0.9375rem] font-bold text-white transition hover:bg-[#0e703c]"><WhatsAppIcon className="h-4 w-4" />Cotizar ahora</a>
                {quote.lines.length ? (
                  <dl className="mt-4 divide-y divide-[#eef0f3] border-y border-[#eef0f3]">
                    {quote.lines.map((line) => (
                      <div key={line.key} className="flex items-baseline justify-between gap-3 py-2 text-sm">
                        <dt className="text-[#676a70]">{line.label}</dt>
                        <dd className="font-semibold text-[#08090b]">{formatQuoteUsd(line.amountUsd)}</dd>
                      </div>
                    ))}
                    <div className="flex items-baseline justify-between gap-3 py-2 text-sm">
                      <dt className="font-bold text-[#08090b]">Total estimado</dt>
                      <dd className="font-bold text-[#08090b]">{formatQuoteUsd(quote.totalUsd)}</dd>
                    </div>
                  </dl>
                ) : null}
                {quote.lines.length ? (
                  <div className="mt-4 rounded-xl border border-[#eef0f3] bg-[#f8f9fa] px-4 py-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a8d91]">
                      Este total incluye
                    </p>
                    <ul className="mt-2 grid gap-1.5 text-sm text-[#3a3d42] sm:grid-cols-2">
                      {quote.lines.map((line) => (
                        <li key={line.key} className="flex gap-1.5">
                          <span aria-hidden className="font-bold text-[#128c4b]">✓</span>
                          <span>{line.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {/* Formato fijado por Gabriel (2026-12-21): mercado y
                    beneficio en DOS líneas separadas, nunca unidas con «·». */}
                {quote.marketUsd || quote.benefitUsd ? (
                  <div className="mt-3 space-y-1">
                    {quote.marketUsd ? (
                      <p className="text-xs leading-relaxed text-[#676a70]">
                        Valor de mercado estimado en RD: {formatQuoteUsd(quote.marketUsd)}
                      </p>
                    ) : null}
                    {quote.benefitUsd ? (
                      <p className="text-xs leading-relaxed text-[#676a70]">
                        Beneficio estimado: {formatQuoteUsd(quote.benefitUsd)}
                      </p>
                    ) : null}
                  </div>
                ) : null}
                {/* Notas fijas de la plantilla de cotización (Gabriel, 2026-12-21). */}
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#3a3d42]">
                  <li className="flex gap-1.5">
                    <span aria-hidden className="font-bold text-[#128c4b]">✓</span>
                    <span>Tienes hasta 3 meses para pagar el impuesto de la placa definitiva.</span>
                  </li>
                  <li className="flex gap-1.5">
                    <span aria-hidden className="font-bold text-[#128c4b]">✓</span>
                    <span>Te ayudamos a gestionar la venta con financiamiento.</span>
                  </li>
                </ul>
                <p className="mt-2 text-xs leading-relaxed text-[#676a70]">
                  Total estimado con el desglose de esta ficha. La cotización final se confirma por WhatsApp según la unidad y el día de la compra.
                </p>
                {/* Evaluación Valcron (Gabriel, 2026-12-23): la ficha
                    muestra la revisión individual de ESTE vehículo, con
                    los valores reales de su propio desglose. */}
                <div className="mt-5 rounded-xl border border-[#e5e7eb] bg-white px-4 py-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#c44d03]">
                    Evaluación Valcron
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#08090b]">
                    Este vehículo pasó la revisión completa antes de publicarse.
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-[#3a3d42]">
                    {photos.length ? (
                      <li className="flex gap-1.5">
                        <span aria-hidden className="font-bold text-[#128c4b]">✓</span>
                        <span>Fotos del lote revisadas ({photos.length} fotos)</span>
                      </li>
                    ) : null}
                    <li className="flex gap-1.5">
                      <span aria-hidden className="font-bold text-[#128c4b]">✓</span>
                      <span>Golpe leve verificado en las fotos</span>
                    </li>
                    {towLine ? (
                      <li className="flex gap-1.5">
                        <span aria-hidden className="font-bold text-[#128c4b]">✓</span>
                        <span>Grúa cotizada del patio a Miami: {formatQuoteUsd(towLine.amountUsd)}</span>
                      </li>
                    ) : null}
                    {taxesLine ? (
                      <li className="flex gap-1.5">
                        <span aria-hidden className="font-bold text-[#128c4b]">✓</span>
                        <span>Impuestos y placa calculados: {formatQuoteUsd(taxesLine.amountUsd)}</span>
                      </li>
                    ) : null}
                    {quote.benefitUsd ? (
                      <li className="flex gap-1.5">
                        <span aria-hidden className="font-bold text-[#128c4b]">✓</span>
                        <span>Beneficio verificado contra el mercado en RD: {formatQuoteUsd(quote.benefitUsd)}</span>
                      </li>
                    ) : null}
                  </ul>
                </div>
              </>
            ) : (
              <>
                <p className="mt-3 text-3xl font-bold tracking-tight">{price.primary}</p>
                <p className="mt-3 text-xs leading-relaxed text-[#676a70]">
                  {hasAuctionPrice
                    ? AUCTION_PRICE_NOTE
                    : "Precio estimado. La cotización final se confirma por WhatsApp según la unidad y el día de la compra."}
                </p>
              </>
            )}
            {/* Sello AutoCheck (Gabriel, 2026-12-23): visible en TODAS las
                fichas, en la caja de compra bajo el precio. Es un enlace
                discreto (no un segundo botón de WhatsApp): lleva al pedido
                del historial VIN por WhatsApp. El reporte lo corre Valcron
                en su cuenta de AutoHelperBot (US$1.50) cuando el cliente lo
                pide. */}
            <a
              href={historyWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-center gap-3 rounded-xl bg-[#0a2a5e] px-4 py-3 text-white shadow-sm transition hover:bg-[#0d3577]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                  <path d="M12 3l7 2.8V11c0 4.6-3 7.9-7 9.2C8 18.9 5 15.6 5 11V5.8L12 3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  <path d="M9 11.6l2.1 2.1 4.3-4.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold leading-tight tracking-wide">
                  AutoCheck<span className="align-super text-[9px] font-semibold">®</span>
                </span>
                <span className="block text-xs leading-snug text-white/80">
                  Historial VIN disponible · Pídelo por WhatsApp
                </span>
              </span>
            </a>
            {/* UNA sola acción principal en la ficha (Gabriel, 2026-12-22):
                el «Cotizar ahora» de arriba, pegado al total. El
                botón duplicado del cierre se eliminó; solo cuando NO hay
                desglose (y por tanto no se renderizó el de arriba) este
                bloque muestra el botón, para que la ficha tenga siempre
                exactamente uno. El formulario queda como enlace de texto
                discreto al final de la ficha. */}
            {!quote ? (
              <div className="mt-6">
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-xl bg-[#128c4b] px-4 text-center text-[0.9375rem] font-bold text-white transition hover:bg-[#0e703c]"><WhatsAppIcon className="h-4 w-4" />Cotizar ahora</a>
              </div>
            ) : null}
            <div className="mt-3">
              <FavoriteButton vehicle={vehicle} variant="detail" />
            </div>
            <div className="mt-6 rounded-xl border border-[#eef0f3] bg-[#f8f9fa] px-4 py-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a8d91]">Ubicación / Envío</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3a3d42]">
                Vehículo en venta en Estados Unidos. Valcron lo compra por ti, lo importa y te lo entrega en República Dominicana.
              </p>
            </div>
          </aside>
        </div>

        {specs.length ? (
          <section className="mt-12">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#08090b]">
              Especificaciones
            </h2>
            <dl
              className="mt-5 grid grid-cols-1 gap-px overflow-hidden border border-[#e8eaed] bg-[#e8eaed] sm:grid-cols-2 lg:grid-cols-3"
              style={{ borderRadius: "1rem" }}
            >
              {specs.map((item) => (
                <div key={item.label} className="bg-white px-4 py-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a8d91]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 break-words text-sm font-medium text-[#08090b]">{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        {/* Con desglose válido, la «Descripción» guardada es la propia
            cotización y duplicaría el panel de arriba: no se repite. Sin
            desglose, la descripción es el contenido de respaldo. */}
        {description && !quote ? (
          <section className="mt-12 max-w-3xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#08090b]">
              Descripción
            </h2>
            <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-[#3a3d42]">{description}</p>
          </section>
        ) : null}

        {/* Simplificación 2026-12-21: fuera la prosa de etapas (ya vive en
            el desglose y la calculadora); se conserva el aviso en 1 línea. */}
        <p className="mt-12 max-w-3xl text-sm leading-relaxed text-[#3a3d42]">
          <strong className="font-semibold text-[#08090b]">Lo que nunca pagas:</strong>{" "}
          cargos que no estén en tu cotización aprobada. Si un costo cambia, se
          te avisa antes, no después.
        </p>

        <p className="mt-8 text-sm text-[#676a70]">
          ¿Prefieres que te llamemos?{" "}
          <Link
            href="/solicitar-vehiculo"
            className="font-semibold text-[#08090b] underline-offset-4 hover:underline"
          >
            Escríbenos por el formulario
          </Link>
        </p>

        {/* Transformación 2026-12-22, Fase 4: similares también en las
            fichas de importación (antes solo salían en inventario local). */}
        {similar.length ? (
          <section className="mt-16">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#08090b]">
                Vehículos similares
              </h2>
              <Link
                href="/vehiculos"
                className="text-sm font-semibold text-[#08090b] underline-offset-4 hover:underline"
              >
                Ver más
              </Link>
            </div>
            <div className="grid min-w-0 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {similar.map((item) => (
                <VehicleCard key={item.id} vehicle={item} tone="light" compact />
              ))}
            </div>
          </section>
        ) : null}

        {/* Bloque editorial permanente (2026-12-30): contenido original del
            proceso de importación en cada ficha de subasta. */}
        <VehicleImportGuide
          auction
          hybrid={/hybrid|híbrido|hibrido/i.test(vehicle.fuelType ?? "")}
        />

        {/* Transformación 2026-12-22, Fase 5: guías enlazadas desde la ficha. */}
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#08090b]">
            Guías para importar con confianza
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <Link
              href="/guias/importar-vehiculo-estados-unidos-republica-dominicana"
              className="rounded-2xl border border-[#e8eaed] bg-white p-5 transition hover:border-[#08090b]"
            >
              <p className="font-display text-base font-semibold text-[#08090b]">
                Cómo importar un vehículo de EE. UU. a RD, paso a paso
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#676a70]">
                El proceso completo explicado sin tecnicismos.
              </p>
            </Link>
            <Link
              href="/blog/clean-title-salvage-rebuilt-diferencias"
              className="rounded-2xl border border-[#e8eaed] bg-white p-5 transition hover:border-[#08090b]"
            >
              <p className="font-display text-base font-semibold text-[#08090b]">
                Títulos Clean, Salvage y Rebuilt, explicados
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#676a70]">
                Qué significa cada título y qué implica para tu compra.
              </p>
            </Link>
            <Link
              href="/guias/calcular-costo-total-importar-vehiculo"
              className="rounded-2xl border border-[#e8eaed] bg-white p-5 transition hover:border-[#08090b]"
            >
              <p className="font-display text-base font-semibold text-[#08090b]">
                Costos reales de importar: el desglose completo
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#676a70]">
                Cada línea del costo total, con el formato de Valcron.
              </p>
            </Link>
          </div>
        </section>
      </div>
    </article>
  );

  return (
    <article className="section-light bg-[#f5f6f7] pb-[calc(5.5rem+env(safe-area-inset-bottom))] text-[#08090b] lg:pb-16">
      <VehicleContact href={whatsapp} />
      <div
        className="mx-auto w-full max-w-[var(--content-max)] py-6 lg:py-12"
        style={{ paddingInline: "var(--page-gutter)" }}
      >
        <nav aria-label="Migas de pan" className="text-sm text-[#676a70]">
          <ol className="flex min-w-0 flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-[#08090b]">
                Inicio
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              {auctionListing ? (
                <Link href="/vehiculos" className="hover:text-[#08090b]">
                  Vehículos
                </Link>
              ) : (
                <Link href="/inventario" className="hover:text-[#08090b]">
                  Inventario Valcron
                </Link>
              )}
            </li>
            <li aria-hidden>/</li>
            <li className="min-w-0 break-words font-medium text-[#08090b]">
              {year} {make} {model}
            </li>
          </ol>
        </nav>

        <div className="mt-5 grid min-w-0 gap-6 lg:mt-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(20rem,0.95fr)] lg:items-start lg:gap-10">
          <VehicleGallery photos={photos} title={title} />

          <aside
            className="min-w-0 border border-[#e8eaed] bg-white p-5 shadow-[0_10px_30px_rgba(8,9,11,0.04)] sm:p-6 lg:sticky lg:top-[calc(var(--header-height)+1rem)]"
            style={{ borderRadius: "1rem" }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p
                className={`rounded-md border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${badge.className}`}
              >
                {badge.label}
              </p>
              <CurrencySwitch compact tone="light" />
            </div>

            <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a8d91]">
              {year}
            </p>
            <h1 className="mt-1 break-words font-display text-[1.85rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#08090b] sm:text-[2.35rem]">
              {make} {model}
            </h1>
            {vehicle.trim ? (
              <p className="mt-2 text-base text-[#676a70] sm:text-lg">{vehicle.trim}</p>
            ) : null}

            {sold ? (
              <p
                className="mt-5 border border-[#e8eaed] bg-[#f5f6f7] px-4 py-3 text-sm leading-relaxed text-[#676a70]"
                style={{ borderRadius: "0.75rem" }}
              >
                Esta unidad figura como vendida. Conservamos la ficha para consulta. Si buscas algo
                similar, revisa el inventario o escríbenos por WhatsApp.
              </p>
            ) : null}

            <div className="mt-6 border-t border-[#e8eaed] pt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a8d91]">
                {price.label}
              </p>
              <p className="mt-1 font-display text-[2rem] font-bold tracking-tight text-[#08090b] sm:text-[2.5rem]">
                {price.primary}
              </p>
              {price.secondary ? (
                <p className="mt-1 text-sm text-[#676a70]">{price.secondary}</p>
              ) : null}
              {priceNote ? (
                <p className="mt-3 text-sm leading-relaxed text-[#676a70]">{priceNote}</p>
              ) : null}
              {canFinance ? <div className="mt-5"><FinanceSimulator key={vehicle.id} priceUsd={financeAmount} downPaymentDop={vehicle.pricing.downPaymentDop} vehicleTitle={title} fixedPrice /></div> : null}
              {auctionListing ? <Link href={importCalculatorHref(vehicle)} className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-[#a54d1c] underline underline-offset-4">¿Cuánto me sale puesto en RD?</Link> : null}
            </div>

            {highlightSpecs.length ? (
              <dl className="mt-6 grid grid-cols-2 gap-3">
                {highlightSpecs.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[#eef0f3] bg-[#f8f9fa] px-3 py-3 text-left"
                  >
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8a8d91]">
                      {item.label}
                    </dt>
                    <dd className="mt-1 break-words text-sm font-semibold text-[#08090b]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}

            <div className="mt-7 hidden flex-col gap-3 lg:flex">
              {!sold ? (
                <a href="#consulta" className="btn-primary w-full">
                  {primaryCta}
                </a>
              ) : null}
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-xl border border-[#d8dbe0] bg-white text-[0.9375rem] font-bold text-[#08090b] transition hover:border-[#08090b]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Cotizar ahora
              </a>
              {canFinance ? (
                <Link
                  href={`/calculadoras/financiamiento?monto=${financeAmount}${vehicle.pricing.downPaymentDop != null ? `&inicialDop=${vehicle.pricing.downPaymentDop}` : ""}`}
                  className="inline-flex min-h-[3.25rem] w-full items-center justify-center rounded-xl border border-transparent text-[0.9375rem] font-bold text-[#676a70] underline-offset-4 hover:underline"
                >
                  Conocer opciones de financiamiento
                </Link>
              ) : null}
            </div>
          </aside>
        </div>

        {specs.length ? (
          <section className="mt-12 lg:mt-16">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#08090b]">
              Especificaciones
            </h2>
            <dl
              className="mt-5 grid grid-cols-1 gap-px overflow-hidden border border-[#e8eaed] bg-[#e8eaed] sm:grid-cols-2 lg:grid-cols-3"
              style={{ borderRadius: "1rem" }}
            >
              {specs.map((item) => (
                <div key={item.label} className="bg-white px-4 py-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a8d91]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 break-words text-sm font-medium text-[#08090b]">{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        {!sold ? (
          <section className="mt-12 max-w-3xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#08090b]">
              Ubicación / Entrega
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3a3d42]">
              Nuestro dealer está en {SITE.address.full}. Escríbenos por WhatsApp para coordinar tu visita o la entrega.
            </p>
          </section>
        ) : null}

        {features.length ? (
          <section className="mt-12 max-w-3xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#08090b]">
              Características
            </h2>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="rounded-xl border border-[#e8eaed] bg-white px-4 py-3 text-sm text-[#3a3d42]"
                >
                  {feature}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {description ? (
          <section className="mt-12 max-w-3xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#08090b]">
              Descripción
            </h2>
            <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-[#3a3d42]">{description}</p>
          </section>
        ) : null}

        {/* Bloque editorial permanente (2026-12-30): contenido original del
            proceso de importación también en fichas de inventario local. */}
        <VehicleImportGuide
          auction={false}
          hybrid={/hybrid|híbrido|hibrido/i.test(vehicle.fuelType ?? "")}
        />

        {!sold ? (
          <section
            id="consulta"
            className="mt-14 scroll-mt-28 grid min-w-0 gap-8 rounded-2xl border border-[#e8eaed] bg-white p-5 shadow-[0_10px_30px_rgba(8,9,11,0.03)] sm:p-7 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
          >
            <div className="min-w-0">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#08090b]">
                Solicitar información
              </h2>
              <p className="mt-3 max-w-md text-base leading-relaxed text-[#676a70]">
                Déjanos tus datos y un asesor te contacta sobre este {year} {make} {model}. También
                puedes escribirnos por WhatsApp.
              </p>
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-xl border border-[#d8dbe0] px-5 text-[0.9375rem] font-bold text-[#08090b] transition hover:border-[#08090b]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Cotizar ahora
              </a>
            </div>
            <QuoteForm
              submitLabel="Solicitar información"
              vehicleId={vehicle.id}
              defaultVehicleInterest={title}
              defaultMessage={auctionListing ? AUCTION_QUOTE_PREFILL : undefined}
            />
          </section>
        ) : null}

        {similar.length ? (
          <section className="mt-16">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#08090b]">
                Vehículos similares
              </h2>
              <Link
                href={auctionListing ? "/vehiculos" : "/inventario"}
                className="text-sm font-semibold text-[#08090b] underline-offset-4 hover:underline"
              >
                Ver más
              </Link>
            </div>
            <div className="grid min-w-0 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {similar.map((item) => (
                <VehicleCard key={item.id} vehicle={item} tone="light" compact />
              ))}
            </div>
          </section>
        ) : null}
      </div>

      {!sold ? (
        <div
          data-sticky-cta
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e8eaed] bg-white px-3 pt-2.5 lg:hidden"
          style={{ paddingBottom: "max(0.65rem, env(safe-area-inset-bottom))" }}
        >
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2">
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[#d8dbe0] bg-white px-3 text-[13px] font-semibold text-[#08090b]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              WhatsApp
            </a>
            <a
              href="#consulta"
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#08090b] px-3 text-[13px] font-semibold text-white"
            >
              Solicitar información
            </a>
          </div>
        </div>
      ) : null}
    </article>
  );
}
