import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";
import { resetInquiryAbuseGuard } from "@/lib/inquiry-abuse";

const { createClient, insert, from } = vi.hoisted(() => ({ createClient: vi.fn(), insert: vi.fn(), from: vi.fn() }));
vi.mock("@/utils/supabase/server", () => ({ createClient }));

function request(body: unknown) {
  return new Request("https://www.valcronmotors.com/api/public/sorteo", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  });
}

describe("public sorteo endpoint", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    resetInquiryAbuseGuard();
    insert.mockResolvedValue({ error: null });
    from.mockReturnValue({ insert });
    createClient.mockResolvedValue({ from });
  });

  it.each([null, [], "invalid", 3])("rejects non-object JSON without contacting Supabase: %j", async (body) => {
    expect((await POST(request(body))).status).toBe(400);
    expect(createClient).not.toHaveBeenCalled();
  });

  it("rejects invalid entries without inserting", async () => {
    expect((await POST(request({ nombre: "Juan", whatsapp: "123", instagram: "juan" }))).status).toBe(400);
    expect(insert).not.toHaveBeenCalled();
  });

  it("persists a valid entry with normalized WhatsApp digits", async () => {
    const response = await POST(request({
      nombre: "Juan Pérez",
      whatsapp: "809-555-0100",
      instagram: "@juan.perez",
      attribution: { utm_source: "instagram", utm_campaign: "sorteo-enero" },
    }));
    expect(response.status).toBe(201);
    expect(from.mock.calls).toEqual([["sorteo_entries"]]);
    expect(insert).toHaveBeenCalledWith(expect.objectContaining({
      nombre: "Juan Pérez",
      whatsapp: "809-555-0100",
      whatsapp_digits: "18095550100",
      instagram: "juan.perez",
      utm_source: "instagram",
      utm_campaign: "sorteo-enero",
    }));
  });

  it("answers alreadyRegistered (200) when the number already participates", async () => {
    insert.mockResolvedValue({ error: { code: "23505", message: "duplicate key value violates unique constraint" } });
    const response = await POST(request({ nombre: "María López", whatsapp: "8095550200", instagram: "maria.lopez" }));
    expect(response.status).toBe(200);
    const payload = (await response.json()) as { data?: { alreadyRegistered?: boolean } };
    expect(payload.data?.alreadyRegistered).toBe(true);
  });

  it("returns a safe error when storage fails", async () => {
    insert.mockResolvedValue({ error: { code: "TEST_FAILURE", message: "boom" } });
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      expect((await POST(request({ nombre: "Ana Ruiz", whatsapp: "8095550300", instagram: "ana.ruiz" }))).status).toBe(500);
    } finally { log.mockRestore(); }
  });
});
