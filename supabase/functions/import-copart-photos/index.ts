// Edge Function: import-copart-photos
//
// Importa las fotos de un lote de Copart al bucket `vehicle-images` de
// Supabase Storage, SIEMPRE en la variante de mayor resolución que sirve
// Copart: la HD (`_hrs.jpg`, 1280×960, marcada con isHdImage en el manifiesto
// lotImages). La variante "full" (`_ful.jpg`) es más pequeña (960×720 o
// incluso 640×480 según el lote) y la miniatura (`_thb.jpg`) es 144×108.
//
// Sin recompresión: los bytes que baja de Copart son los que sube a Storage.
//
// Contrato (compatible hacia atrás con la versión desplegada el 2026-12-20):
//   POST JSON {
//     vehicleId: string,            // uuid del vehículo (carpeta en el bucket)
//     lotNumber?: string,           // lote de Copart: se lee su manifiesto
//     manifestUrl?: string,         // URL lotImages alternativa al lotNumber
//     imageUrls?: string[]          // URLs cs.copart.com ya conocidas
//   }
//   → 200 { ok: true, vehicleId, uploaded: [{ path, bytes }], errors: [] }
//
// La verificación JWT de la plataforma queda ACTIVADA (igual que el
// 2026-12-20); las escrituras usan SUPABASE_SERVICE_ROLE_KEY del entorno.
// La función SOLO sube archivos a Storage: las filas de `vehicle_photos`
// se crean/actualizan aparte (ver README.md de esta carpeta).

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const BUCKET = "vehicle-images";
const MANIFEST_BASE = "https://inventoryv2.copart.io/v1/lotImages";
const COPART_HOST = "cs.copart.com";

type ManifestLink = {
  url?: unknown;
  isThumbNail?: unknown;
  isHdImage?: unknown;
  isEngineSound?: unknown;
};

function isCopartDirectImageUrl(raw: string): boolean {
  try {
    const url = new URL(raw.trim());
    return url.protocol === "https:" && url.hostname === COPART_HOST && url.pathname.startsWith("/v1/");
  } catch {
    return false;
  }
}

/** Mejor variante de una foto: HD primero, luego full, luego lo que haya. */
function preferredManifestUrl(links: ManifestLink[]): string | null {
  const photos = links
    .map((link) => ({
      url: typeof link.url === "string" ? link.url.trim() : null,
      thumb: link.isThumbNail === true,
      hd: link.isHdImage === true,
      engine: link.isEngineSound === true,
    }))
    .filter((link) => link.url && isCopartDirectImageUrl(link.url) && !link.engine);
  const best =
    photos.find((link) => link.hd) ??
    photos.find((link) => !link.thumb && !link.hd) ??
    photos.find((link) => !link.thumb) ??
    photos[0];
  return best?.url ?? null;
}

/** Sube una URL _ful/_thb de Copart a su variante HD (_hrs) equivalente. */
function hdVariantUrl(raw: string): string {
  return raw.replace(/_(?:ful|thb)\.jpg$/i, "_hrs.jpg");
}

async function fetchManifestUrls(manifestUrl: string): Promise<string[]> {
  const response = await fetch(manifestUrl, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!response.ok) throw new Error(`Manifiesto Copart HTTP ${response.status}`);
  const payload = await response.json();
  const lotImages = (payload as { lotImages?: unknown }).lotImages;
  if (!Array.isArray(lotImages)) return [];
  const urls: string[] = [];
  for (const item of lotImages) {
    if (!item || typeof item !== "object") continue;
    const links = (item as { link?: unknown }).link;
    if (!Array.isArray(links)) continue;
    const preferred = preferredManifestUrl(links as ManifestLink[]);
    if (preferred && !urls.includes(preferred)) urls.push(preferred);
  }
  return urls;
}

async function download(url: string): Promise<{ bytes: Uint8Array; contentType: string } | null> {
  const response = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!response.ok) return null;
  const buffer = new Uint8Array(await response.arrayBuffer());
  if (buffer.length === 0) return null;
  return { bytes: buffer, contentType: response.headers.get("content-type") ?? "image/jpeg" };
}

Deno.serve(async (req) => {
  if (req.method !== "POST") {
    return Response.json({ ok: false, error: "method_not_allowed" }, { status: 405 });
  }

  let body: { vehicleId?: unknown; lotNumber?: unknown; manifestUrl?: unknown; imageUrls?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const vehicleId = typeof body.vehicleId === "string" ? body.vehicleId.trim() : "";
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(vehicleId)) {
    return Response.json({ ok: false, error: "invalid_vehicleId" }, { status: 400 });
  }

  // Resolver las URLs fuente en máxima resolución.
  const sourceUrls: string[] = [];
  try {
    if (typeof body.lotNumber === "string" && body.lotNumber.trim()) {
      sourceUrls.push(...(await fetchManifestUrls(`${MANIFEST_BASE}/${body.lotNumber.trim()}`)));
    } else if (typeof body.manifestUrl === "string" && body.manifestUrl.trim()) {
      sourceUrls.push(...(await fetchManifestUrls(body.manifestUrl.trim())));
    }
  } catch (error) {
    return Response.json(
      { ok: false, error: `manifest_failed: ${error instanceof Error ? error.message : String(error)}` },
      { status: 502 },
    );
  }
  if (Array.isArray(body.imageUrls)) {
    for (const value of body.imageUrls) {
      if (typeof value !== "string") continue;
      const trimmed = value.trim();
      if (isCopartDirectImageUrl(trimmed)) sourceUrls.push(hdVariantUrl(trimmed));
    }
  }
  const uniqueUrls = [...new Set(sourceUrls)];
  if (uniqueUrls.length === 0) {
    return Response.json({ ok: false, error: "no_source_images" }, { status: 400 });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
  );

  const uploaded: { path: string; bytes: number }[] = [];
  const errors: string[] = [];
  for (const url of uniqueUrls) {
    const fileName = url.split("/").pop() ?? "";
    if (!/^[a-z0-9][a-z0-9._-]{0,120}\.(jpe?g|png|webp)$/i.test(fileName)) {
      errors.push(`nombre_invalido: ${url}`);
      continue;
    }
    // Si la variante HD no existe para esta foto, se cae a la URL original.
    let file = await download(url);
    if (!file && /_hrs\.jpg$/i.test(url)) {
      file = await download(url.replace(/_hrs\.jpg$/i, "_ful.jpg"));
    }
    if (!file) {
      errors.push(`descarga_fallida: ${url}`);
      continue;
    }
    const path = `${vehicleId}/${fileName}`;
    const { error } = await supabase.storage.from(BUCKET).upload(path, file.bytes, {
      contentType: file.contentType,
      upsert: true,
    });
    if (error) {
      errors.push(`subida_fallida: ${path}: ${error.message}`);
      continue;
    }
    uploaded.push({ path, bytes: file.bytes.length });
  }

  return Response.json({ ok: uploaded.length > 0, vehicleId, uploaded, errors });
});
