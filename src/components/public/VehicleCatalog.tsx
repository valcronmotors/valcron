"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { InventoryEmptyState } from "@/components/public/LandingInventory";
import { SearchRequestForm } from "@/components/public/SearchRequestForm";
import { VehicleCard } from "@/components/public/VehicleCard";
import {
  catalogQueryString,
  filterCatalogVehicles,
  uniqueAnos,
  uniqueDanos,
  uniqueMarcas,
  uniqueModelos,
  uniqueTitulos,
  type TitleBucket,
} from "@/lib/public-filters";
import { PUBLIC_INVENTORY_EMPTY } from "@/lib/admin-copy";
import type { PublicVehicle } from "@/lib/public-catalog";

const fieldClass = "field-input";

export type CatalogFilters = {
  listing: string;
  marca: string;
  modelo: string;
  ano: string;
  precioMin: string;
  precioMax: string;
  search: string;
  tipo: string;
  titulo: string;
  dano: string;
  totalMin: string;
  totalMax: string;
};

const TIPO_OPTIONS = [
  { value: "", label: "Todos" },
  { value: "suv", label: "SUV" },
  { value: "pickup", label: "Pickups" },
  { value: "sedan", label: "Sedanes" },
  { value: "hibridos", label: "Híbridos" },
] as const;

const TITULO_LABELS: Record<TitleBucket, string> = {
  clean: "Título limpio (Clean)",
  salvage: "Salvage",
  rebuilt: "Rebuilt",
};

export function VehicleCatalog({
  initialFilters,
  initialVehicles = [],
  initialError = null,
  catalogKind = "local",
  basePath = "/vehiculos",
  initialSort = "recent",
}: {
  initialFilters: CatalogFilters;
  initialVehicles?: PublicVehicle[];
  initialError?: string | null;
  /** Locks catalog boundary — never mixes local stock with auction opportunities. */
  catalogKind?: "local" | "auction";
  basePath?: "/vehiculos";
  initialSort?: string;
}) {
  const router = useRouter();
  const vehicles = initialVehicles;
  const error = initialError;
  const listing = catalogKind === "auction" ? "auction" : "dealer";
  const [marca, setMarca] = useState(initialFilters.marca);
  const [modelo, setModelo] = useState(
    initialFilters.modelo.trim().toUpperCase(),
  );
  const [ano, setAno] = useState(initialFilters.ano);
  const [precioMin, setPrecioMin] = useState(initialFilters.precioMin);
  const [precioMax, setPrecioMax] = useState(initialFilters.precioMax);
  const [search, setSearch] = useState(initialFilters.search);
  const [tipo, setTipo] = useState(initialFilters.tipo);
  const [titulo, setTitulo] = useState(initialFilters.titulo);
  const [dano, setDano] = useState(initialFilters.dano);
  const [totalMin, setTotalMin] = useState(initialFilters.totalMin);
  const [totalMax, setTotalMax] = useState(initialFilters.totalMax);
  const [sort, setSort] = useState(initialSort);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const marcas = useMemo(() => {
    const values = new Set(uniqueMarcas(vehicles));
    if (marca) values.add(marca);
    return [...values].sort();
  }, [marca, vehicles]);
  const modelos = useMemo(
    () => uniqueModelos(vehicles, marca || undefined),
    [marca, vehicles],
  );
  const anos = useMemo(() => {
    const values = new Set(uniqueAnos(vehicles));
    const selected = Number(ano);
    if (Number.isFinite(selected) && selected > 0) values.add(selected);
    return [...values].sort((a, b) => b - a);
  }, [ano, vehicles]);
  const titulos = useMemo(() => uniqueTitulos(vehicles), [vehicles]);
  const danos = useMemo(() => uniqueDanos(vehicles), [vehicles]);

  const visible = useMemo(
    () =>
      filterCatalogVehicles(
        vehicles,
        {
          listing,
          marca,
          modelo,
          ano,
          precioMin,
          precioMax,
          search,
          tipo,
          titulo,
          dano,
          totalMin,
          totalMax,
        },
        sort,
      ),
    [ano, dano, listing, marca, modelo, precioMax, precioMin, search, sort, tipo, titulo, totalMax, totalMin, vehicles],
  );

  useEffect(() => {
    const qs = catalogQueryString({
      listing: "",
      marca,
      modelo,
      ano,
      precioMin,
      precioMax,
      search,
      tipo,
      titulo,
      dano,
      totalMin,
      totalMax,
    });
    router.replace(qs ? `${basePath}?${qs}` : basePath, { scroll: false });
  }, [ano, basePath, dano, marca, modelo, precioMax, precioMin, router, search, tipo, titulo, totalMax, totalMin]);

  function clearFilters() {
    setMarca("");
    setModelo("");
    setAno("");
    setPrecioMin("");
    setPrecioMax("");
    setSearch("");
    setTipo("");
    setTitulo("");
    setDano("");
    setTotalMin("");
    setTotalMax("");
  }

  const chips = [
    marca ? { key: "marca", label: marca } : null,
    modelo ? { key: "modelo", label: modelo } : null,
    ano ? { key: "ano", label: ano } : null,
    search ? { key: "search", label: search } : null,
    precioMin ? { key: "precioMin", label: `Desde US$ ${precioMin}` } : null,
    precioMax ? { key: "precioMax", label: `Hasta US$ ${precioMax}` } : null,
    tipo
      ? {
          key: "tipo",
          label: TIPO_OPTIONS.find((option) => option.value === tipo)?.label ?? tipo,
        }
      : null,
    titulo
      ? {
          key: "titulo",
          label: TITULO_LABELS[titulo as TitleBucket] ?? titulo,
        }
      : null,
    dano ? { key: "dano", label: dano } : null,
    totalMin ? { key: "totalMin", label: `Total desde RD$ ${totalMin}` } : null,
    totalMax ? { key: "totalMax", label: `Total hasta RD$ ${totalMax}` } : null,
  ].filter(Boolean) as { key: string; label: string }[];

  const filters = (
    <div className="grid min-w-0 gap-4 md:grid-cols-2 xl:grid-cols-4">
      <label className="hidden min-w-0 text-sm text-[#5c5c5c] lg:block lg:col-span-2 xl:col-span-4">
        Buscar
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Marca, modelo o VIN"
          className={fieldClass}
          inputMode="search"
        />
      </label>
      <label className="block min-w-0 text-sm text-[#5c5c5c]">
        Marca
        <select
          value={marca}
          onChange={(event) => {
            setMarca(event.target.value);
            setModelo("");
          }}
          className={fieldClass}
        >
          <option value="">Todas</option>
          {marcas.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label className="block min-w-0 text-sm text-[#5c5c5c]">
        Modelo
        <select
          value={modelo}
          onChange={(event) => setModelo(event.target.value)}
          className={fieldClass}
        >
          <option value="">Todos</option>
          {modelos.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label className="block min-w-0 text-sm text-[#5c5c5c]">
        Año
        <select
          value={ano}
          onChange={(event) => setAno(event.target.value)}
          className={fieldClass}
        >
          <option value="">Todos</option>
          {anos.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label className="block min-w-0 text-sm text-[#5c5c5c]">
        Tipo
        <select
          value={tipo}
          onChange={(event) => setTipo(event.target.value)}
          className={fieldClass}
        >
          {TIPO_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      {titulos.length ? (
        <label className="block min-w-0 text-sm text-[#5c5c5c]">
          Título
          <select
            value={titulo}
            onChange={(event) => setTitulo(event.target.value)}
            className={fieldClass}
          >
            <option value="">Todos</option>
            {titulos.map((option) => (
              <option key={option} value={option}>
                {TITULO_LABELS[option]}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      {danos.length ? (
        <label className="block min-w-0 text-sm text-[#5c5c5c]">
          Daño
          <select
            value={dano}
            onChange={(event) => setDano(event.target.value)}
            className={fieldClass}
          >
            <option value="">Todos</option>
            {danos.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <label className="block min-w-0 text-sm text-[#5c5c5c]">
        Precio mínimo (USD)
        <input
          type="number"
          min={0}
          inputMode="numeric"
          value={precioMin}
          onChange={(event) => setPrecioMin(event.target.value)}
          className={fieldClass}
        />
      </label>
      <label className="block min-w-0 text-sm text-[#5c5c5c]">
        Precio máximo (USD)
        <input
          type="number"
          min={0}
          inputMode="numeric"
          value={precioMax}
          onChange={(event) => setPrecioMax(event.target.value)}
          className={fieldClass}
        />
      </label>
      <label className="block min-w-0 text-sm text-[#5c5c5c]">
        Total en RD$ desde
        <input
          type="number"
          min={0}
          inputMode="numeric"
          value={totalMin}
          onChange={(event) => setTotalMin(event.target.value)}
          className={fieldClass}
        />
      </label>
      <label className="block min-w-0 text-sm text-[#5c5c5c]">
        Total en RD$ hasta
        <input
          type="number"
          min={0}
          inputMode="numeric"
          value={totalMax}
          onChange={(event) => setTotalMax(event.target.value)}
          className={fieldClass}
        />
      </label>
      <div className="flex items-end">
        <button
          type="button"
          onClick={clearFilters}
          className="h-12 w-full rounded-full border border-[#e4e6ea] text-sm font-medium text-[#08090b]"
        >
          Limpiar filtros
        </button>
      </div>
    </div>
  );

  const emptyCatalog = vehicles.length === 0 || Boolean(error);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!filtersOpen) return;
    const root = sheetRef.current;
    if (!root) return;
    const focusables = [
      ...root.querySelectorAll<HTMLElement>(
        "button, [href], input, select, textarea",
      ),
    ].filter((node) => !node.hasAttribute("disabled"));
    focusables[0]?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setFiltersOpen(false);
        return;
      }
      if (event.key !== "Tab" || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [filtersOpen]);

  return (
    <div className="grid min-w-0 gap-6 lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:items-start lg:gap-10">
      <aside className="hidden lg:block">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8a8d91]">
          {catalogKind === "auction" ? "Vehículos para importar" : "Todos los modelos"}
        </p>
        <nav className="mt-4 grid" aria-label="Filtrar por marca">
          <button
            type="button"
            className={`border-l-2 py-2 pl-3 text-left text-sm transition-colors ${
              !marca
                ? "border-[#08090b] font-semibold text-[#08090b]"
                : "border-transparent text-[#58595b] hover:text-[#08090b]"
            }`}
            onClick={() => {
              setMarca("");
              setModelo("");
            }}
          >
            Todos
          </button>
          {marcas.map((option) => (
            <button
              type="button"
              key={option}
              className={`border-l-2 py-2 pl-3 text-left text-sm transition-colors ${
                marca === option
                  ? "border-[#08090b] font-semibold text-[#08090b]"
                  : "border-transparent text-[#58595b] hover:text-[#08090b]"
              }`}
              onClick={() => {
                setMarca(option);
                setModelo("");
              }}
            >
              {option}
            </button>
          ))}
        </nav>
      </aside>

      <div className="grid min-w-0 gap-4">
        <div className="grid gap-3">
          <p className="text-sm font-medium text-[#676a70]">
            {visible.length === 1
              ? "1 vehículo"
              : `${visible.length} vehículos`}
          </p>
          <label className="block text-sm text-[#676a70] lg:hidden">
            Buscar
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Marca, modelo o VIN"
              className={fieldClass}
              inputMode="search"
            />
          </label>
          <div className="grid grid-cols-2 gap-2 lg:flex lg:flex-wrap lg:items-center lg:justify-end">
            <button
              type="button"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#e4e6ea] bg-white px-4 text-sm font-medium lg:hidden"
              onClick={() => setFiltersOpen(true)}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filtros
            </button>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="h-12 rounded-full border border-[#e4e6ea] bg-white px-4 text-sm"
              aria-label="Ordenar"
            >
              <option value="recent">Más recientes</option>
              <option value="benefit">Mayor beneficio</option>
              <option value="sale">Disponibilidad más cercana</option>
              <option value="total-asc">Total en RD: menor a mayor</option>
              <option value="total-desc">Total en RD: mayor a menor</option>
              <option value="year">Año</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
            </select>
          </div>
        </div>

        {chips.length ? (
          <div className="flex flex-wrap gap-2">
            {chips.map((chip) => (
              <button
                type="button"
                key={`${chip.key}-${chip.label}`}
                className="inline-flex min-h-11 items-center rounded-full border border-[#e4e6ea] px-3 text-xs text-[#0b0c0e]"
                onClick={() => {
                  if (chip.key === "marca") {
                    setMarca("");
                    setModelo("");
                  }
                  if (chip.key === "modelo") setModelo("");
                  if (chip.key === "ano") setAno("");
                  if (chip.key === "search") setSearch("");
                  if (chip.key === "precioMin") setPrecioMin("");
                  if (chip.key === "precioMax") setPrecioMax("");
                  if (chip.key === "tipo") setTipo("");
                  if (chip.key === "titulo") setTitulo("");
                  if (chip.key === "dano") setDano("");
                  if (chip.key === "totalMin") setTotalMin("");
                  if (chip.key === "totalMax") setTotalMax("");
                }}
              >
                {chip.label} ×
              </button>
            ))}
          </div>
        ) : null}

        <div className="hidden border-y border-[#e5e5e5] bg-white py-5 lg:block">
          {filters}
        </div>

        {filtersOpen ? (
          <div className="fixed inset-0 z-[90] lg:hidden">
            <button
              type="button"
              className="absolute inset-0 bg-black/40"
              aria-label="Cerrar filtros"
              onClick={() => setFiltersOpen(false)}
            />
            <div
              ref={sheetRef}
              role="dialog"
              aria-modal="true"
              aria-label="Filtros"
              className="absolute inset-x-0 bottom-0 max-h-[88svh] overflow-y-auto rounded-t-2xl bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold">Filtros</h2>
                <button
                  type="button"
                  onClick={() => setFiltersOpen(false)}
                  aria-label="Cerrar"
                  className="inline-flex h-11 w-11 items-center justify-center"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {filters}
              <button
                type="button"
                className="btn-primary mt-4 h-12 w-full"
                onClick={() => setFiltersOpen(false)}
              >
                Ver resultados
              </button>
            </div>
          </div>
        ) : null}

        {visible.length === 0 ? (
          emptyCatalog ? (
            <InventoryEmptyState
              tone="light"
              title={PUBLIC_INVENTORY_EMPTY.title}
              copy={PUBLIC_INVENTORY_EMPTY.copy}
              showRequest
            />
          ) : (
            <div className="grid gap-4">
              <SearchRequestForm />
              <div>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="btn-secondary"
                >
                  Limpiar filtros
                </button>
              </div>
            </div>
          )
        ) : (
          <div className="grid min-w-0 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {visible.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                tone="light"
              />
            ))}
          </div>
        )}
        {catalogKind === "auction" ? (
          <p className="text-center text-xs leading-relaxed text-[#676a70]">
            Cada tarjeta muestra el total estimado puesto en RD; el desglose
            completo está en la ficha de cada vehículo. La disponibilidad
            puede cambiar y la cotización final se confirma por
            WhatsApp según la unidad.
          </p>
        ) : null}
        {catalogKind === "local" ? (
          <p className="text-center text-sm text-[#676a70]">
            ¿Buscas un vehículo para importar?{" "}
            <Link href="/vehiculos" className="font-semibold text-[#2b6cff]">
              Explorar vehículos
            </Link>
          </p>
        ) : null}
      </div>
    </div>
  );
}
