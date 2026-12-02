import { Suspense } from "react";
import Link from "next/link";
import { PageContainer } from "@/components/public/layout";
import { CatalogSkeleton } from "@/components/public/InventorySkeleton";
import { VehicleCatalog, type CatalogFilters } from "@/components/public/VehicleCatalog";
import { loadLocalStockVehicles } from "@/lib/public-inventory";
import { publicPageMetadata } from "@/lib/seo";

export const metadata = publicPageMetadata({
  title: "Vehículos en venta en Santo Domingo Este",
  description:
    "Vehículos disponibles directamente a través de Valcron Motors en Santo Domingo Este. Filtra por marca, modelo y año.",
  path: "/inventario",
});

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

async function InventarioCatalog({
  searchParams,
}: {
  searchParams: Promise<{
    marca?: string;
    modelo?: string;
    ano?: string;
    precioMin?: string;
    precioMax?: string;
    q?: string;
  }>;
}) {
  const params = await searchParams;
  const inventory = await loadLocalStockVehicles();
  const filters: CatalogFilters = {
    listing: "dealer",
    marca: firstParam(params.marca),
    modelo: firstParam(params.modelo),
    ano: firstParam(params.ano),
    precioMin: firstParam(params.precioMin),
    precioMax: firstParam(params.precioMax),
    search: firstParam(params.q),
  };

  return (
    <VehicleCatalog
      catalogKind="local"
      basePath="/inventario"
      initialVehicles={inventory.data}
      initialError={inventory.error}
      initialFilters={filters}
    />
  );
}

export default function InventarioPage({
  searchParams,
}: {
  searchParams: Promise<{
    marca?: string;
    modelo?: string;
    ano?: string;
    precioMin?: string;
    precioMax?: string;
    q?: string;
  }>;
}) {
  return (
    <main className="section-light bg-white">
      <PageContainer className="pb-14 pt-8 md:pb-16 md:pt-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a8d91]">Inventario Valcron</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#08090b] md:text-4xl lg:text-[2.75rem]">
          Vehículos disponibles
        </h1>
        <nav aria-label="Categorías del catálogo" className="mt-5 flex flex-wrap gap-2">
          <Link href="/subastas" className="inline-flex min-h-11 items-center rounded-xl bg-[#101114] px-5 text-sm font-semibold text-white hover:bg-[#303136]">Oportunidades de subasta</Link>
          <span aria-current="page" className="inline-flex min-h-11 items-center rounded-xl border border-[#d8d8d8] bg-white px-5 text-sm font-semibold text-[#252525]">Vehículos disponibles</span>
          <a href="https://www.supercarros.com/Dealers/valcronmotorsgroup/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-xl border border-[#d8d8d8] bg-white px-5 text-sm font-semibold text-[#252525] hover:bg-[#f4f4f5]">Ver inventario en SuperCarros</a>
        </nav>
        <div className="mt-6 md:mt-8">
          <Suspense fallback={<CatalogSkeleton />}>
            <InventarioCatalog searchParams={searchParams} />
          </Suspense>
        </div>
      </PageContainer>
    </main>
  );
}
