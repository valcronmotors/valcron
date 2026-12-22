# import-copart-photos — fotos Full HD (2026-12-21)

## Diagnóstico (medido el 2026-12-21)

Copart sirve 3 variantes por foto en el manifiesto `lotImages`:

| Variante | Sufijo | Tamaño medido |
|---|---|---|
| Miniatura | `_thb.jpg` | 144×108 |
| "Full" | `_ful.jpg` | 960×720 — y en algunos lotes **640×480** o 800×600 |
| **HD** | `_hrs.jpg` (`isHdImage: true`) | **1280×960 en todos los lotes medidos** |

La importación anterior guardaba la variante `_ful.jpg`. Muestra de portadas
ya publicadas (19 medidas): 8 en 960×720, 2 en 640×480, 1 en 800×600, 8 en
1280×960 (esas últimas entraron por otra vía). La galería muestra la foto a
~900 px CSS en desktop (hasta ~1,800 px de dispositivo en retina) y a 100vw
en móvil (~1,170 px de dispositivo en pantallas 3x): con 960×720 — y peor con
640×480 — se ve pixelada. La ruta pública `/api/public/vehicle-images`
sirve el archivo crudo, sin optimizar ni recortar: **la calidad la decide el
archivo guardado**.

## Qué cambió

- `index.ts` (esta carpeta): la función ahora elige siempre la variante HD
  (`isHdImage` / sufijo `_hrs.jpg`), con caída a `_ful.jpg` solo si la HD no
  existe para esa foto. Sin recompresión. Mismo contrato de entrada
  (`vehicleId` + `lotNumber` | `manifestUrl` | `imageUrls`) y misma salida
  (archivos en `vehicle-images/{vehicleId}/{archivo}`).
- Repo (Next): `parseCopartLotImagesManifest` ahora prefiere el link HD;
  `normalizePhotoUrl` deriva `_hrs.jpg` desde la miniatura; `next.config`
  declara `images.qualities: [75, 85, 90]`, `VehiclePhoto` usa calidad 90 y
  `PageHero` 85.

## Redespliegue (panel de Supabase, con la sesión guardada)

1. Supabase → proyecto **Valcron-Website** (`utdcadmpgwxvxkaqrtzj`) →
   Edge Functions → `import-copart-photos`.
2. Abrir el código desplegado y confirmar que su contrato de entrada es el
   de este `index.ts` (si difiere en nombres de campos, trasplantar SOLO el
   bloque de selección HD: preferir el link con `isHdImage` / sufijo
   `_hrs.jpg`). Pegar el `index.ts` de esta carpeta si el contrato coincide.
3. Deploy con **Verify JWT ACTIVADO** (igual que quedó el 2026-12-20).
4. Probar con UN vehículo: invocarla con su `vehicleId` y `lotNumber`, y
   comprobar en Storage que los archivos nuevos son `*_hrs.jpg` y pesan
   ~170–360 KB (1280×960).

## Re-importación de todo el catálogo publicado

1. Invocar la función una vez por vehículo publicado (45 al 2026-12-21;
   la lista sale de `vehicles` con `published = true` o de
   `https://www.valcronmotors.com/api/public/vehicles`). Los vehículos que
   la tarea de subida esté importando deben usar YA la función corregida.
2. Apuntar las filas de `vehicle_photos` a los archivos HD (conserva orden
   y portada; solo cambia la ruta de las fotos cuyo gemelo `_hrs` exista):

```sql
update public.vehicle_photos vp
set storage_path = regexp_replace(vp.storage_path, '_(ful|thb)\.jpg$', '_hrs.jpg')
where vp.storage_path ~ '_(ful|thb)\.jpg$'
  and exists (
    select 1 from storage.objects o
    where o.bucket_id = 'vehicle-images'
      and o.name = regexp_replace(vp.storage_path, '_(ful|thb)\.jpg$', '_hrs.jpg')
  );
```

3. Vehículos cuyas fotos actuales NO son de Copart (nombres con VIN o UUID,
   p. ej. los CR-V `2024-Honda-CR-V-<VIN>-1.jpg` en 960×720): invocar la
   función con su `lotNumber`, insertar las filas de los objetos `_hrs`
   nuevos y borrar las filas viejas de ese vehículo, dejando la primera
   foto HD como portada (`is_cover`).
4. Verificación: abrir 4 fichas al azar (desktop y móvil), ampliar la
   galería a pantalla completa y confirmar nitidez; la portada pública debe
   medir 1280×960 (antes: 960×720 / 640×480).

## Límite de la fuente

1280×960 es lo máximo que Copart sirve hoy para estos lotes: no existe
variante 1920×1080. Si algún lote no trajera link HD en su manifiesto, la
función guarda su `_ful.jpg` y así queda reportado en la respuesta
(`uploaded[].path` sin sufijo `_hrs`).
