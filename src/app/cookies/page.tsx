import { ContentPage } from "@/components/public/ContentPage";
import { SITE } from "@/lib/site";
import { publicPageMetadata } from "@/lib/seo";

export const metadata = publicPageMetadata({
  title: "Cookies",
  description: `Qué cookies usa el sitio de ${SITE.legalName}: técnicas, analíticas y publicitarias de Google AdSense, y cómo gestionarlas.`,
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <ContentPage kicker="Legal" title="Cookies">
      <p>
        <strong>Última actualización: 30 de diciembre de 2026.</strong> Esta página
        explica qué es una cookie, cuáles utiliza el sitio de {SITE.name} y cómo
        puedes gestionarlas. Complementa nuestra{" "}
        <a href="/privacidad">política de privacidad</a>.
      </p>

      <h2 className="pt-4 font-display text-xl font-bold">¿Qué es una cookie?</h2>
      <p>
        Una cookie es un archivo pequeño que un sitio web guarda en tu navegador
        cuando lo visitas. Sirve para que el sitio recuerde información de tu visita
        (por ejemplo, tus preferencias) y para medir cómo se usa el sitio. Las
        cookies no son programas y no pueden dañar tu equipo.
      </p>

      <h2 className="pt-4 font-display text-xl font-bold">Cookies que utilizamos</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          <strong>Necesarias o técnicas:</strong> imprescindibles para que el sitio
          funcione: seguridad, navegación, sesión y presentación del inventario
          público. Sin ellas, partes del sitio no operarían.
        </li>
        <li>
          <strong>De preferencias:</strong> recuerdan elecciones tuyas, como la
          moneda en que ves los precios o los vehículos que marcaste como favoritos.
        </li>
        <li>
          <strong>Analíticas:</strong> herramientas de medición de Google
          (Google Analytics y etiquetas de Google) nos ayudan a saber, de forma
          agregada, qué páginas se visitan y cómo llegan los visitantes. No las
          usamos para identificarte personalmente.
        </li>
        <li>
          <strong>Publicitarias (Google AdSense):</strong> Google, como proveedor
          tercero, utiliza cookies —incluida la cookie de DoubleClick— para
          publicar anuncios en este sitio y mostrarlos según tus visitas a este y a
          otros sitios de Internet.
        </li>
      </ul>

      <h2 className="pt-4 font-display text-xl font-bold">Cookies de terceros</h2>
      <p>
        Al visitar páginas con contenido o servicios de terceros (anuncios de
        Google, videos o mapas incrustados, botones de redes sociales), esos
        proveedores pueden instalar sus propias cookies, regidas por sus políticas.
        No controlamos esas cookies desde Valcron Motors.
      </p>

      <h2 className="pt-4 font-display text-xl font-bold">Cómo gestionar o bloquear las cookies</h2>
      <p>
        Puedes permitir, bloquear o eliminar las cookies desde la configuración de
        tu navegador (normalmente en «Privacidad» o «Seguridad»). Ten en cuenta que
        bloquear las cookies necesarias puede afectar el funcionamiento del sitio.
        Para la publicidad basada en intereses de Google, puedes ajustar tus
        preferencias en la{" "}
        <a href="https://www.google.com/settings/ads" target="_blank" rel="noreferrer">
          configuración de anuncios de Google
        </a>{" "}
        o en{" "}
        <a href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer">
          aboutads.info
        </a>
        .
      </p>

      <h2 className="pt-4 font-display text-xl font-bold">Preguntas</h2>
      <p>
        Si tienes preguntas sobre esta página o sobre el tratamiento de tus datos,
        contáctanos por WhatsApp al {SITE.whatsappDisplay}.
      </p>
    </ContentPage>
  );
}
