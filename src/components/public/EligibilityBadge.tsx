import { BadgeCheck, TriangleAlert } from "lucide-react";
import { publicImportEligibility } from "@/lib/auctions/public-eligibility";
import type { PublicVehicle } from "@/types/vehicle";

/**
 * Sello «Importable a RD» o aviso de no elegibilidad (Función 10).
 * Si los datos no alcanzan para verificar, no muestra nada.
 */
export function EligibilityBadge({
  vehicle,
  variant = "card",
}: {
  vehicle: PublicVehicle;
  variant?: "card" | "detail";
}) {
  const result = publicImportEligibility(vehicle);
  if (result.status === "unknown") return null;

  if (result.status === "eligible") {
    return (
      <p
        className={`inline-flex items-center gap-1.5 font-semibold text-[#0e703c] ${
          variant === "detail" ? "text-sm" : "text-xs"
        }`}
      >
        <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
        Importable a RD
      </p>
    );
  }

  return (
    <div
      role="note"
      className={`flex items-start gap-2 border border-amber-300 bg-amber-50 text-left text-amber-900 ${
        variant === "detail"
          ? "rounded-xl px-4 py-3 text-sm"
          : "rounded-lg px-3 py-2 text-xs"
      }`}
    >
      <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>
        <strong className="font-semibold">Revisa su elegibilidad para RD:</strong>{" "}
        {result.reasons.join(" ")}
      </span>
    </div>
  );
}
