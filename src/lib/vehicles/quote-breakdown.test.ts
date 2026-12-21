import { describe, expect, it } from "vitest";
import { parseQuoteBreakdown } from "@/lib/vehicles/quote-breakdown";

// Formato A — plantilla antigua de Copart (Mazda CX-5 Touring 2021, lote 69381916).
const FORMAT_A = `Desglose estimado de inversión:

Precio de compra estimado (Buy It Now): US$10,003

Reparación estimada: US$0

Grúa / transporte interno estimado: US$250

Título / trámites estimados: US$0

Flete marítimo estimado: US$975

Impuestos de importación estimados: US$5,398

Costo total estimado puesto en RD: US$16,626

Mercado estimado en RD: US$23,900

Beneficio potencial estimado: US$7,274`;

// Formato B — plantilla compacta (Honda CR-V EX-L 2024, lote 78612206).
const FORMAT_B = `COTIZACIÓN ESTIMADA (TOTAL PUESTO EN RD): • Costo del vehículo: $400

• Reparación estimada: $4,500

• Grúa estimada: $250

• Cambio de título: $450

• Flete marítimo: $975

• Impuestos y Placa: $8,107

TOTAL ESTIMADO: $14,682

Valor de mercado estimado: $43,000

Beneficio estimado: $28,318`;

// Formato C — plantilla fija oficial con «.00 USD» (Toyota Highlander Platinum 2023, lote 72092246).
const FORMAT_C = `🚗 COTIZACIÓN DE IMPORTACIÓN

TOYOTA HIGHLANDER PLATINUM 2023

• Millas: 136,326

• VIN: 5TDKDRBH7PS000671

• Título: Limpio

• Tiempo de llegada: 30 a 45 días

DESGLOSE DE COSTOS

• Costo del vehículo: $26,500.00 USD

• Reparación estimada: $0.00 USD

• Grúa estimada: $250.00 USD

• Cambio de título (Salvage a Rebuilt): $0.00 USD

• Flete marítimo: $975.00 USD

• Impuestos y Placa: $10,700.00 USD

TOTAL ESTIMADO: $38,425.00 USD

📈 Valor de mercado estimado: $47,000.00 USD

💰 Beneficio estimado: $8,575.00 USD`;

describe("parseQuoteBreakdown", () => {
  it("extrae el total del formato A (total 16,626 verificado en la ficha)", () => {
    const quote = parseQuoteBreakdown(FORMAT_A);
    expect(quote?.totalUsd).toBe(16626);
    expect(quote?.purchaseUsd).toBe(10003);
    expect(quote?.marketUsd).toBe(23900);
    expect(quote?.benefitUsd).toBe(7274);
    expect(quote?.lines).toHaveLength(6);
    expect(quote?.lines[0]).toMatchObject({ key: "purchase", amountUsd: 10003 });
    expect(quote?.lines[5]).toMatchObject({ key: "taxes", amountUsd: 5398 });
  });

  it("extrae el total del formato B (total 14,682 verificado en la ficha)", () => {
    const quote = parseQuoteBreakdown(FORMAT_B);
    expect(quote?.totalUsd).toBe(14682);
    expect(quote?.purchaseUsd).toBe(400);
    expect(quote?.marketUsd).toBe(43000);
    expect(quote?.benefitUsd).toBe(28318);
    expect(quote?.lines).toHaveLength(6);
  });

  it("extrae el total del formato C (total 38,425 verificado en la ficha)", () => {
    const quote = parseQuoteBreakdown(FORMAT_C);
    expect(quote?.totalUsd).toBe(38425);
    expect(quote?.purchaseUsd).toBe(26500);
    expect(quote?.marketUsd).toBe(47000);
    expect(quote?.benefitUsd).toBe(8575);
    expect(quote?.lines).toHaveLength(6);
    expect(quote?.lines[1]).toMatchObject({ key: "repair", amountUsd: 0 });
  });

  it("devuelve null sin línea de total", () => {
    expect(parseQuoteBreakdown("Vehículo en buen estado. Precio a consultar.")).toBeNull();
    expect(parseQuoteBreakdown(null)).toBeNull();
    expect(parseQuoteBreakdown("")).toBeNull();
  });

  it("devuelve null si los componentes no cuadran con el total", () => {
    const broken = FORMAT_C.replace("TOTAL ESTIMADO: $38,425.00 USD", "TOTAL ESTIMADO: $20,000.00 USD");
    expect(parseQuoteBreakdown(broken)).toBeNull();
  });
});
