import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageContainer, Section } from "@/components/public/layout";
import {
  catalogMake,
  isHybridVehicle,
  vehicleCategory,
} from "@/lib/public-filters";
import type { PublicVehicle } from "@/types/vehicle";

const TIPO_LINKS = [
  { tipo: "suv", label: "SUV" },
  { tipo: "pickup", label: "Pickups" },
  { tipo: "sedan", label: "Sedanes" },
  { tipo: "hibridos", label: "Híbridos" },
] as const;

/**
 * Accesos rápidos de la home (Transformación 2026-12-22, Fase 1): por tipo
 * y por marca, directos al catálogo ya filtrado. Los conteos salen del
 * catálogo en vivo; un acceso sin unidades no se muestra.
 */
export function HomeQuickAccess({ vehicles }: { vehicles: PublicVehicle[] }) {
  if (vehicles.length === 0) return null;

  const tipoCounts = TIPO_LINKS.map((item) => ({
    ...item,
    count:
      item.tipo === "hibridos"
        ? vehicles.filter((vehicle) => isHybridVehicle(vehicle)).length
        : vehicles.filter(
            (vehicle) => vehicleCategory(vehicle) === item.tipo,
          ).length,
  })).filter((item) => item.count > 0);

  const makeCounts = new Map<string, number>();
  for (const vehicle of vehicles) {
    const make = catalogMake(vehicle);
    if (make) makeCounts.set(make, (makeCounts.get(make) ?? 0) + 1);
  }
  const topMakes = [...makeCounts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "es"))
    .slice(0, 6);

  if (tipoCounts.length === 0 && topMakes.length === 0) return null;

  const chipClass =
    "inline-flex min-h-11 items-center gap-2 rounded-full border border-[#d8dbe0] bg-white px-4 text-sm font-semibold text-[#111111] transition hover:border-[#08090b]";

  return (
    <Section className="section-light bg-[#f7f8fa]" tight>
      <PageContainer>
        <div className="grid gap-6 md:grid-cols-2 md:gap-10">
          {tipoCounts.length ? (
            <div>
              <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a8d91]">
                Buscar por tipo
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {tipoCounts.map((item) => (
                  <Link
                    key={item.tipo}
                    href={`/vehiculos?tipo=${item.tipo}`}
                    className={chipClass}
                  >
                    {item.label}
                    <span className="text-xs font-medium text-[#8a8d91]">
                      {item.count}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
          {topMakes.length ? (
            <div>
              <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a8d91]">
                Marcas con más unidades
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {topMakes.map(([make, count]) => (
                  <Link
                    key={make}
                    href={`/vehiculos?marca=${encodeURIComponent(make)}`}
                    className={chipClass}
                  >
                    {make}
                    <span className="text-xs font-medium text-[#8a8d91]">
                      {count}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
        <p className="mt-6">
          <Link
            href="/vehiculos"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] underline-offset-4 hover:underline"
          >
            Ver todos los vehículos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </p>
      </PageContainer>
    </Section>
  );
}
