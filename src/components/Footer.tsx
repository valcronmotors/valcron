import Link from "next/link";
import { BrandLogo } from "@/components/public/BrandLogo";
import { BusinessLocation } from "@/components/public/BusinessLocation";
import { FooterSocialIcons } from "@/components/shared/SocialLinks";
import { LEGAL_NAV, SITE, whatsappHref } from "@/lib/site";

const headingClass =
  "mb-3 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[#b8bdc7]";
const linkClass =
  "text-[0.875rem] leading-6 text-[#d4d7de] transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/**
 * Footer recortado (Gabriel, 2026-12-22): solo lo útil — Explorar,
 * Recursos, Contacto, datos de la empresa y lo legal. Fuera bloques
 * redundantes (socios, servicios duplicados, enlaces sueltos a guías).
 */
const FOOTER_EXPLORE = [
  { href: "/vehiculos", label: "Vehículos" },
  { href: "/como-funciona", label: "Cómo funciona" },
  { href: "/financiamiento", label: "Financiamiento" },
  { href: "/dealers", label: "Para dealers" },
] as const;

const FOOTER_RESOURCES = [
  { href: "/guias", label: "Guías" },
  { href: "/calculadoras/financiamiento", label: "Calculadora de financiamiento" },
  { href: "/favoritos", label: "Mis favoritos" },
] as const;

const FOOTER_AUCTIONS = [
  { href: "https://www.copart.com", label: "Copart" },
  { href: "https://www.iaai.com", label: "IAAI" },
  { href: "https://www.adesa.com", label: "Adesa" },
  { href: "https://www.manheim.com", label: "Manheim" },
  { href: "https://www.acvauctions.com", label: "ACV" },
  { href: "https://www.openlane.com", label: "OpenLane" },
] as const;

export function Footer({
  showCompactMap = false,
}: {
  showCompactMap?: boolean;
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer relative mt-auto border-t border-white/10 bg-[#050608]">
      <div
        className="relative mx-auto w-full max-w-[var(--content-wide)] py-10 md:py-12"
        style={{ paddingInline: "var(--page-gutter)" }}
      >
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-10">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              aria-label={SITE.brand}
              className="inline-flex bg-transparent [&_img]:drop-shadow-[0_0_1px_rgba(255,255,255,0.7)]"
            >
              <BrandLogo size="footer" tone="onDark" variant="full" />
            </Link>
            <p className="mt-3 max-w-[17rem] text-[0.8125rem] leading-relaxed text-[#d4d7de]">
              Valcron Motors Group, SRL — dealer de vehículos en Santo
              Domingo Este, República Dominicana.
            </p>
            <p className="mt-2 text-[0.8125rem] leading-relaxed text-[#b8bdc7]">
              Dealer asociado
            </p>
            <FooterSocialIcons className="mt-4" />
          </div>

          <nav
            aria-label="Navegación del pie de página"
            className="grid grid-cols-2 gap-x-6 gap-y-7 sm:col-span-2 lg:col-span-4"
          >
            <FooterColumn title="Explorar" items={FOOTER_EXPLORE} />
            <FooterColumn title="Recursos" items={FOOTER_RESOURCES} />
          </nav>

          <div className="sm:col-span-2 lg:col-span-4">
            <h2 className={headingClass}>Contacto</h2>
            <address className="not-italic text-[0.875rem] leading-6 text-[#d4d7de]">
              <p>{SITE.address.full}</p>
              <div className="mt-3 grid gap-2">
                <p>
                  WhatsApp{" "}
                  <a
                    className="font-medium text-white underline-offset-4 hover:underline"
                    href={whatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {SITE.whatsappDisplay}
                  </a>
                </p>
                <p>
                  <Link href="/contacto" className={linkClass}>
                    Contacto
                  </Link>
                </p>
              </div>
            </address>
            {showCompactMap ? (
              <div className="mt-5">
                <BusinessLocation variant="compact" tone="dark" />
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <h2 className={headingClass + " mb-0 shrink-0"}>
              Compramos en EE. UU.
            </h2>
            <ul className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[0.875rem] text-[#d4d7de] sm:justify-end">
              {FOOTER_AUCTIONS.map((auction, index) => (
                <li key={auction.href} className="flex items-center gap-2">
                  {index > 0 ? (
                    <span aria-hidden="true" className="text-[#5c626e]">·</span>
                  ) : null}
                  <a
                    href={auction.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-200 hover:text-white"
                  >
                    {auction.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div
        className="border-t border-white/10 bg-black/70 py-3.5"
        style={{ paddingInline: "var(--page-gutter)" }}
      >
        <div className="mx-auto flex max-w-[var(--content-wide)] flex-col items-center gap-2 text-center text-[0.6875rem] leading-5 text-[#b8bdc7] sm:flex-row sm:justify-between sm:text-left">
          <p>
            © {year} {SITE.legalName}. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
            {LEGAL_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="underline-offset-2 hover:text-white hover:underline"
              >
                {item.label}
              </Link>
            ))}
            <p className="inline-flex items-center gap-1.5 uppercase tracking-[0.12em] text-[#b8bdc7]">
              <DominicanFlag />
              República Dominicana
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <h2 className={headingClass}>{title}</h2>
      <ul className="grid gap-1">
        {items.map((item) => (
          <li key={`${item.href}-${item.label}`}>
            <Link href={item.href} className={linkClass}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DominicanFlag() {
  return (
    <svg viewBox="0 0 18 12" className="h-2.5 w-[0.95rem]" aria-hidden="true">
      <rect width="18" height="12" fill="#002d62" />
      <rect width="9" height="6" fill="#ce1126" />
      <rect x="9" y="6" width="9" height="6" fill="#ce1126" />
      <rect x="7.4" width="3.2" height="12" fill="#fff" />
      <rect y="4.6" width="18" height="2.8" fill="#fff" />
    </svg>
  );
}
