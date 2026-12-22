"use client";

import { useEffect, type ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { CurrencyProvider } from "@/components/public/CurrencyProvider";
import { HomeMobileActionBar } from "@/components/home/HomeInventoryTabs";
import { VehicleContactProvider } from "@/components/public/VehicleContactContext";

export function PublicChrome({ children }: { children: ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    root.classList.add("public-site");
    body.classList.add("public-site");
    return () => {
      root.classList.remove("public-site");
      body.classList.remove("public-site");
    };
  }, []);

  return (
    <CurrencyProvider>
      <VehicleContactProvider>
      {/* pb con safe-area: la barra móvil fija (Ver subastas | WhatsApp) es el
          ÚNICO elemento fijo de contacto (la pastilla flotante de WhatsApp se
          eliminó — Gabriel, 2026-12-21) y no debe tapar el final del
          contenido en ninguna página. */}
      <div className="public-site flex min-h-full flex-1 flex-col bg-[#f5f6f7] pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-[#08090b] lg:pb-0">
        <Navbar />
        <div className="flex min-h-0 flex-1 flex-col overflow-x-clip">{children}</div>
        <Footer />
        <HomeMobileActionBar />
      </div>
      </VehicleContactProvider>
    </CurrencyProvider>
  );
}
