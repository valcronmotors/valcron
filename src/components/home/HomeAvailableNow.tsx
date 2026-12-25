import Link from "next/link";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { SITE, whatsappHref } from "@/lib/site";

/**
 * Banda «Disponibles ahora» (Reenfoque 2026-12-25): el website es la
 * vitrina del inventario PROPIO de Valcron. Las unidades disponibles en
 * el dealer rotan y parte del inventario vive en los clasificados, así
 * que esta banda lleva a los tres destinos reales: el catálogo del
 * sitio, SuperCarros y WhatsApp — sin prometer fichas que no estén
 * publicadas. Tema claro, acento naranja, sin bloques negros.
 */
export function HomeAvailableNow() {
  return (
    <section aria-label="Disponibles ahora en Valcron" className="bg-white">
      <div className="mx-auto w-full max-w-[110rem] px-[var(--page-gutter)] pb-2 pt-12 sm:pt-16">
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#c44d03]">
          Disponibles ahora
        </p>
        <h2 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
          Inventario propio, listo para entrega
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#3a3d42]">
          Son los vehículos de nuestro propio inventario en Santo Domingo
          Este, evaluados uno por uno antes de salir a la venta. El
          inventario rota cada semana: confirma por WhatsApp lo disponible
          hoy o mira las unidades publicadas en los clasificados.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={whatsappHref(
              "Hola Valcron, quiero saber qué vehículos tienen disponibles ahora.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            Preguntar por WhatsApp
          </a>
          <a
            href={SITE.supercarrosDealerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Ver en SuperCarros
          </a>
          <Link
            href="/vehiculos"
            className="inline-flex items-center text-sm font-bold text-[#111111] underline-offset-4 hover:underline"
          >
            Ver el catálogo
          </Link>
        </div>
      </div>
    </section>
  );
}
