import { describe, expect, it } from "vitest";
import {
  normalizeInstagramHandle,
  normalizeWhatsappDigits,
  validateSorteoEntry,
} from "./sorteo";

describe("normalizeWhatsappDigits", () => {
  it.each([
    ["8095550100", "18095550100"],
    ["809-555-0100", "18095550100"],
    ["+1 (809) 555-0100", "18095550100"],
    ["18095550100", "18095550100"],
  ])("normaliza %s a %s", (input, expected) => {
    expect(normalizeWhatsappDigits(input)).toBe(expected);
  });

  it.each([["5550100"], ["809555010"], ["28095550100"], [""], [null]])(
    "rechaza %j",
    (input) => {
      expect(normalizeWhatsappDigits(input)).toBeNull();
    },
  );
});

describe("normalizeInstagramHandle", () => {
  it("acepta con y sin @", () => {
    expect(normalizeInstagramHandle("@valcronmotorsgroup")).toBe("valcronmotorsgroup");
    expect(normalizeInstagramHandle("juan.perez_01")).toBe("juan.perez_01");
  });

  it.each([[""], ["con espacios"], ["@@"], [".empieza"], ["termina."], ["a".repeat(31)]])(
    "rechaza %j",
    (input) => {
      expect(normalizeInstagramHandle(input)).toBeNull();
    },
  );
});

describe("validateSorteoEntry", () => {
  it("valida un registro completo con UTM", () => {
    const result = validateSorteoEntry({
      nombre: "  Juan Pérez ",
      whatsapp: "809-555-0100",
      instagram: "@juan.perez",
      utm: { utm_source: "instagram", utm_campaign: "sorteo-enero", otro: "ignorado" },
    });
    expect(result.error).toBeNull();
    expect(result.data).toEqual({
      nombre: "Juan Pérez",
      whatsapp: "809-555-0100",
      whatsapp_digits: "18095550100",
      instagram: "juan.perez",
      utm_source: "instagram",
      utm_medium: null,
      utm_campaign: "sorteo-enero",
      utm_content: null,
      utm_term: null,
    });
  });

  it("exige nombre, WhatsApp válido e Instagram válido", () => {
    expect(validateSorteoEntry({ whatsapp: "8095550100", instagram: "juan" }).error).toMatch(/nombre/i);
    expect(validateSorteoEntry({ nombre: "Juan", whatsapp: "123", instagram: "juan" }).error).toMatch(/WhatsApp/);
    expect(validateSorteoEntry({ nombre: "Juan", whatsapp: "8095550100", instagram: "no válido" }).error).toMatch(/Instagram/);
  });
});
