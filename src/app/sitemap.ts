import type { MetadataRoute } from "next";
import { isAuctionCatalogVehicle } from "@/lib/catalogs";
import { listArticles, contentPath } from "@/lib/content";
import { MODEL_PAGES } from "@/lib/model-pages";
import { SITE } from "@/lib/site";
import { getPublicSitemapVehicles } from "@/lib/vehicles/adapter";
import { vehiclePath } from "@/lib/vehicles/vehicle-slugs";

const STATIC_PATHS = [
  "/",
  "/comprar",
  "/solicitar-vehiculo",
  "/vehiculos",
  "/importacion",
  "/financiamiento",
  "/servicios",
  "/nosotros",
  "/contacto",
  "/blog",
  "/guias",
  "/preguntas-frecuentes",
  "/calculadoras",
  "/calculadoras/financiamiento",
  "/calculadoras/importacion",
  "/dealers",
  "/importacion-china-japon",
  "/mapa-del-sitio",
  "/privacidad",
  "/terminos",
  "/cookies",
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: path === "/" ? SITE.url : `${SITE.url}${path}`,
  }));

  const blogEntries: MetadataRoute.Sitemap = listArticles("blog").map((article) => ({
    url: `${SITE.url}${contentPath(article)}`,
    lastModified: article.updatedAt,
  }));

  const guideEntries: MetadataRoute.Sitemap = listArticles("guide").map((article) => ({
    url: `${SITE.url}${contentPath(article)}`,
    lastModified: article.updatedAt,
  }));

  let vehicleEntries: MetadataRoute.Sitemap = [];
  try {
    const vehicles = await getPublicSitemapVehicles();
    // Solo fichas de subasta: el inventario local salió del website (Fase 1).
    vehicleEntries = (vehicles.data ?? []).filter(isAuctionCatalogVehicle).map((vehicle) => ({
      url: `${SITE.url}${vehiclePath(vehicle.slug)}`,
      lastModified: vehicle.updatedAt ?? vehicle.publishedAt ?? undefined,
      images: vehicle.images.map((image) => image.url.startsWith("http") ? image.url : `${SITE.url}${image.url}`),
    }));
  } catch {
    // Preview / local builds without public Supabase config still emit static routes.
  }

  const modelEntries: MetadataRoute.Sitemap = MODEL_PAGES.map((page) => ({
    url: `${SITE.url}/importar/${page.slug}`,
  }));

  return [...staticEntries, ...blogEntries, ...guideEntries, ...modelEntries, ...vehicleEntries];
}
