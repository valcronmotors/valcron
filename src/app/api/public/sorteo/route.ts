import { publicActionError } from "@/lib/action-errors";
import {
  clientIpFromRequest,
  inquiryAbuseGuard,
  inquiryFingerprint,
  inquiryIpGuard,
  isInquiryHoneypot,
} from "@/lib/inquiry-abuse";
import { publicJson, publicOptions } from "@/lib/public-catalog";
import { validateSorteoEntry } from "@/lib/sorteo";
import { createClient } from "@/utils/supabase/server";

export const dynamic = "force-dynamic";

export function OPTIONS(request: Request) {
  return publicOptions(request);
}

/**
 * Registro público del sorteo (/sorteo). Un registro por número de
 * WhatsApp: la tabla sorteo_entries tiene único sobre whatsapp_digits y,
 * si el número ya participa, se responde 200 con alreadyRegistered en vez
 * de un error (el formulario muestra «Este número ya está participando»).
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const input: unknown = await request.json();
    if (!input || typeof input !== "object" || Array.isArray(input)) {
      return publicJson(request, { error: "No se pudo leer el registro." }, 400);
    }
    body = input as Record<string, unknown>;
  } catch {
    return publicJson(request, { error: "No se pudo leer el registro." }, 400);
  }

  if (isInquiryHoneypot(body.empresa ?? body.company ?? body.website)) {
    return publicJson(request, { data: { received: true } }, 201);
  }

  const attribution =
    body.attribution && typeof body.attribution === "object" && !Array.isArray(body.attribution)
      ? (body.attribution as Record<string, unknown>)
      : {};

  const parsed = validateSorteoEntry({
    nombre: body.nombre ?? body.name,
    whatsapp: body.whatsapp ?? body.telefono ?? body.phone,
    instagram: body.instagram,
    utm: body.utm ?? attribution,
  });

  if (!parsed.data) {
    return publicJson(request, { error: parsed.error }, 400);
  }

  const fingerprint = inquiryFingerprint({
    name: parsed.data.nombre,
    phone: parsed.data.whatsapp_digits,
    email: null,
    vehicleId: null,
  });
  const ip = clientIpFromRequest(request);
  const ipLimit = inquiryIpGuard(ip);
  if (!ipLimit.ok) {
    return publicJson(request, { error: ipLimit.error }, 429);
  }
  const abuse = inquiryAbuseGuard(fingerprint);
  if (!abuse.ok) {
    return publicJson(request, { error: abuse.error }, 429);
  }

  const supabase = await createClient();
  const { error } = await supabase.from("sorteo_entries").insert({
    nombre: parsed.data.nombre,
    whatsapp: parsed.data.whatsapp,
    whatsapp_digits: parsed.data.whatsapp_digits,
    instagram: parsed.data.instagram,
    utm_source: parsed.data.utm_source,
    utm_medium: parsed.data.utm_medium,
    utm_campaign: parsed.data.utm_campaign,
    utm_content: parsed.data.utm_content,
    utm_term: parsed.data.utm_term,
  });

  if (error) {
    if (error.code === "23505") {
      return publicJson(request, { data: { received: true, alreadyRegistered: true } }, 200);
    }
    console.error("sorteo entry insert failed", error.code ?? "unknown");
    return publicJson(request, { error: publicActionError(error, "No se pudo guardar tu registro.") }, 500);
  }

  return publicJson(request, { data: { received: true } }, 201);
}
