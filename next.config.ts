import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/data/import-tax-table-:hash.json",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Activos estáticos de /public (fotos, videos, logos, fuentes): se
        // reemplazan por deploy con nombre nuevo o quedan fijos; caché
        // larga e inmutable para que el tráfico de campaña no los re-pida.
        source:
          "/:dir(videos|marketing|branding|images|brands|partners|fonts)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, immutable",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(self), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        // Transformación 2026-12-22 (Fase 1): el catálogo público vive en
        // /vehiculos; /subastas queda como redirección 301 permanente para
        // que los anuncios de Meta y los enlaces ya compartidos (Facebook,
        // reels, WhatsApp) sigan resolviendo. La query se preserva.
        source: "/subastas",
        destination: "/vehiculos",
        statusCode: 301,
      },
      {
        source: "/subastas/:id",
        destination: "/vehiculos/:id",
        statusCode: 301,
      },
      {
        // Reenfoque 2026-12-25 (decisión de Gabriel): se paró la
        // importación para clientes finales. Las superficies públicas
        // de importación para terceros se retiran y su tráfico va al
        // catálogo de inventario propio. Las páginas y los datos se
        // conservan en el repo/la base; solo se retira el acceso.
        source: "/calculadoras/importacion",
        destination: "/vehiculos",
        statusCode: 301,
      },
      {
        source: "/calculadoras/subasta",
        destination: "/vehiculos",
        statusCode: 301,
      },
      {
        source: "/seguimiento",
        destination: "/",
        statusCode: 301,
      },
      {
        // Las landings SEO «Importar [modelo]» eran importación por
        // encargo para clientes: mismo retiro del 2026-12-25.
        source: "/importar/:modelo",
        destination: "/vehiculos",
        statusCode: 301,
      },
      {
        // Fase 1 (2026-12-18): el website es solo importación; el catálogo
        // local /inventario se retira y su tráfico va a /vehiculos.
        // /inventario/[id] lo resuelve la propia ruta con 301 según el tipo
        // de ficha (importación → /vehiculos/[id]; local → /vehiculos).
        source: "/inventario",
        destination: "/vehiculos",
        statusCode: 301,
      },
      {
        source: "/vehiculo/veh_015",
        destination: "/vehiculos",
        statusCode: 301,
      },
      {
        source: "/vehiculo/veh_028",
        destination: "/vehiculos",
        statusCode: 301,
      },
      {
        source: "/blog/ley-103-13-incentivo-vehiculos-hibridos-electricos",
        destination: "/blog/vehiculos-hibridos-republica-dominicana",
        statusCode: 301,
      },
      {
        source: "/blog/financiamiento-vehiculos-republica-dominicana-requisitos",
        destination: "/financiamiento",
        statusCode: 301,
      },
      {
        source: "/quienes-somos",
        destination: "/nosotros",
        statusCode: 301,
      },
      {
        source: "/calculadora-financiamiento",
        destination: "/calculadoras/financiamiento",
        statusCode: 301,
      },
      {
        source: "/blog/como-importar-vehiculo-eeuu-republica-dominicana",
        destination: "/blog/comprar-vehiculo-estados-unidos-republica-dominicana",
        statusCode: 301,
      },
      {
        source: "/blog/subastas-copart-manheim-como-funcionan",
        destination: "/blog/copart-vs-iaa-subastas-vehiculos-estados-unidos",
        statusCode: 301,
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Next 16 exige allowlist de calidades: fotos de vehículos y héroes se
    // sirven en alta (85–90) para que se vean Full HD; 75 queda para usos
    // menores heredados. El archivo guardado sigue siendo la variante HD de
    // Copart (1280×960); desde el 2026-12-22 las fotos públicas pasan por el
    // optimizador (AVIF/WebP al tamaño de pantalla, calidad 90) en vez de
    // servirse crudas desde /api/public/vehicle-images.
    qualities: [75, 85, 90],
    minimumCacheTTL: 86400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "host", value: "admin.valcronmotors.com" }],
          destination: "/admin",
        },
      ],
    };
  },
};

export default nextConfig;
