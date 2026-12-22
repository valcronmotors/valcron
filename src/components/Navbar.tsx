"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/public/BrandLogo";
import { CurrencySwitch } from "@/components/public/CurrencyProvider";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import {
  HEADER_WHATSAPP_MESSAGE,
  MAIN_NAV,
  SITE,
  usesMarketingChrome,
  whatsappHref,
} from "@/lib/site";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  const base = href.split("?")[0] ?? href;
  return pathname === base || pathname.startsWith(`${base}/`);
}

const linkClass =
  "relative inline-flex min-h-11 items-center gap-1 px-2.5 py-2 text-[14px] font-medium text-[#3B3B3B] transition-colors duration-180 hover:text-[#111111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] xl:px-3 xl:text-[15px]";
const linkActive =
  "text-[#111111] after:absolute after:bottom-0 after:left-2.5 after:right-2.5 after:h-[2px] after:bg-[#111111]";

export function Navbar() {
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  if (pathname !== menuPath) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    function onScroll() {
      setCompact(window.scrollY > 20);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    function applyOverflow() {
      document.body.style.overflow = open && !desktop.matches ? "hidden" : "";
    }
    applyOverflow();
    desktop.addEventListener("change", applyOverflow);
    return () => {
      desktop.removeEventListener("change", applyOverflow);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (open) menuButtonRef.current?.focus();
  }, [open]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (!usesMarketingChrome(pathname)) {
    return null;
  }

  const quoteHref = whatsappHref(HEADER_WHATSAPP_MESSAGE);

  return (
    <>
      <header
        className={`site-header sticky top-0 z-[80] ${compact ? "is-compact" : ""}`}
      >
        <div
          className="mx-auto flex h-full w-full max-w-[var(--content-wide)] items-center gap-4 lg:gap-6"
          style={{ paddingInline: "var(--page-gutter)" }}
        >
          <Link
            href="/"
            aria-label={SITE.brand}
            className="relative z-10 shrink-0"
            onClick={() => setOpen(false)}
          >
            <BrandLogo size="header" tone="onLight" variant="full" />
          </Link>

          <nav
            className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 overflow-visible lg:flex"
            aria-label="Principal"
          >
            {MAIN_NAV.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${linkClass} ${active ? linkActive : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="relative z-10 ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div>
              <CurrencySwitch compact tone="light" />
            </div>
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 items-center gap-2 rounded-full bg-[#128c4b] px-4 text-sm font-semibold text-white transition-colors duration-180 hover:bg-[#0e703c] sm:inline-flex lg:h-11"
            >
              <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
              Cotizar por WhatsApp
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center text-[#111111] lg:hidden"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
            >
              <span className="flex w-5 flex-col gap-[6px]" aria-hidden="true">
                <span
                  className={`h-[1.5px] w-full bg-current transition-transform ${open ? "translate-y-[3.75px] rotate-45" : ""}`}
                />
                <span
                  className={`h-[1.5px] w-full bg-current transition-transform ${open ? "-translate-y-[3.75px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-nav"
          className="fixed inset-0 z-[70] flex flex-col bg-white pt-[var(--header-height)] lg:hidden"
        >
          <nav
            className="flex flex-1 flex-col overflow-y-auto px-5 pb-4"
            aria-label="Menú"
          >
            {MAIN_NAV.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-14 items-center border-b border-[#E5E7EB] text-lg font-semibold ${
                    active ? "text-[#111111]" : "text-[#3B3B3B]"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="grid gap-3 border-t border-[#E5E7EB] px-5 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp h-12 w-full"
              onClick={() => setOpen(false)}
            >
              <WhatsAppIcon className="h-4 w-4" />
              Cotizar por WhatsApp
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
