"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export type ImportSearchOptions = {
  makes: string[];
  modelsByMake: Record<string, string[]>;
};

/**
 * Buscador marca/modelo del hero (Fase 1, §4 del plan 2026-12-17):
 * lleva directo al catálogo único de /vehiculos ya filtrado.
 */
export function HomeImportSearch({ options }: { options: ImportSearchOptions }) {
  const router = useRouter();
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");

  const models = useMemo(
    () => (make ? (options.modelsByMake[make] ?? []) : []),
    [make, options.modelsByMake],
  );

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (make) params.set("marca", make);
    if (model) params.set("modelo", model);
    const qs = params.toString();
    router.push(qs ? `/vehiculos?${qs}` : "/vehiculos");
  }

  const selectClass =
    "min-h-[3.25rem] w-full min-w-0 rounded-xl border border-[#e4e6ea] bg-white px-3 py-2 text-base text-[#08090b] focus:border-[#c44d03] focus:outline-none focus:ring-2 focus:ring-[#c44d03]/20 disabled:bg-[#f3f4f5]";

  return (
    <form
      onSubmit={submit}
      className="mx-auto grid w-full max-w-[42rem] gap-2.5 sm:grid-cols-[1fr_1fr_auto] sm:gap-3"
      aria-label="Buscar vehículos por marca y modelo"
    >
      <label className="block min-w-0 text-left">
        <span className="sr-only">Marca</span>
        <select
          value={make}
          onChange={(event) => {
            setMake(event.target.value);
            setModel("");
          }}
          className={selectClass}
        >
          <option value="">Todas las marcas</option>
          {options.makes.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label className="block min-w-0 text-left">
        <span className="sr-only">Modelo</span>
        <select
          value={model}
          onChange={(event) => setModel(event.target.value)}
          disabled={!make}
          className={selectClass}
        >
          <option value="">Todos los modelos</option>
          {models.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="btn-primary whitespace-nowrap"
      >
        <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
        Buscar
      </button>
    </form>
  );
}
