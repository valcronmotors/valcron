import { ContentPage } from "@/components/public/ContentPage";
import { SITE } from "@/lib/site";
import { publicPageMetadata } from "@/lib/seo";

export const metadata = publicPageMetadata({
  title: "Política de privacidad",
  description: `Política de privacidad de ${SITE.legalName}: qué datos recogemos, cómo los usamos, cookies, publicidad de Google AdSense y tus derechos.`,
  path: "/privacidad",
});

export default function PrivacidadPage() {
  return (
    <ContentPage kicker="Legal" title="Política de privacidad">
      <p>
        <strong>Última actualización: 30 de diciembre de 2026.</strong> Esta política
        explica qué datos personales recoge {SITE.legalName} (en adelante, «Valcron
        Motors») a través de valcronmotors.com, para qué los usa, con quién los
        comparte y qué derechos tienes sobre ellos. Al usar este sitio aceptas las
        prácticas descritas aquí.
      </p>

      <h2 className="pt-4 font-display text-xl font-bold">1. Responsable del tratamiento</h2>
      <p>
        {SITE.legalName}, dealer de vehículos ubicado en {SITE.address.full}. Puedes
        contactarnos en cualquier momento por WhatsApp al {SITE.whatsappDisplay}.
      </p>

      <h2 className="pt-4 font-display text-xl font-bold">2. Datos que recogemos</h2>
      <p>Recogemos únicamente los datos necesarios para atender tu solicitud:</p>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          <strong>Datos de contacto:</strong> nombre, teléfono/WhatsApp y correo
          electrónico que nos facilitas en los formularios de contacto, cotización,
          financiamiento o solicitud de vehículo.
        </li>
        <li>
          <strong>Datos de tu interés comercial:</strong> vehículo de interés, VIN si
          nos lo compartes para una verificación, presupuesto y mensajes que nos
          envías.
        </li>
        <li>
          <strong>Datos de navegación:</strong> páginas visitadas, dispositivo,
          navegador y dirección IP aproximada, recogidos mediante cookies y
          herramientas de medición (ver sección 5).
        </li>
      </ul>
      <p>
        No recogemos datos bancarios ni de tarjetas a través de este sitio: los pagos
        de una importación o compra se coordinan directamente con nuestro equipo por
        los canales formales del dealer.
      </p>

      <h2 className="pt-4 font-display text-xl font-bold">3. Para qué usamos tus datos</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Responder tus consultas y preparar cotizaciones de vehículos e importación.</li>
        <li>Gestionar el proceso de compra o importación que nos encargues (compra en EE. UU., transporte, despacho y registro).</li>
        <li>Enviarte el estado de tu gestión cuando nos lo pides.</li>
        <li>Mejorar el sitio y medir qué contenidos resultan útiles a los visitantes.</li>
        <li>Cumplir obligaciones legales y fiscales propias de un dealer importador en República Dominicana.</li>
      </ul>
      <p>
        <strong>No vendemos tu información personal</strong> ni la cedemos a terceros
        con fines comerciales ajenos a tu solicitud.
      </p>

      <h2 className="pt-4 font-display text-xl font-bold">4. Con quién compartimos datos</h2>
      <p>
        Solo compartimos lo indispensable con los actores que intervienen en tu
        gestión o en el funcionamiento del sitio: la plataforma de subasta o el
        vendedor en EE. UU. cuando compras por encargo, la naviera y el agente de
        aduanas que despacha tu vehículo, las instituciones públicas competentes
        (DGA, DGII, INTRANT) para el despacho y registro, y los proveedores
        tecnológicos que alojan este sitio y sus herramientas de medición y
        publicidad (Google). Cada uno trata los datos según sus propias políticas.
      </p>

      <h2 className="pt-4 font-display text-xl font-bold">5. Cookies y publicidad (Google AdSense)</h2>
      <p>
        Este sitio utiliza cookies propias y de terceros. Puedes leer el detalle en
        nuestra página de <a href="/cookies">Cookies</a>. En particular:
      </p>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          <strong>Google AdSense y la cookie de DoubleClick:</strong> Google, como
          proveedor tercero, utiliza cookies para publicar anuncios en este sitio.
          El uso de la cookie de DoubleClick permite a Google y a sus socios mostrar
          anuncios basados en las visitas que haces a este y a otros sitios de
          Internet.
        </li>
        <li>
          <strong>Publicidad personalizada:</strong> puedes inhabilitar el uso de la
          cookie de DoubleClick para la publicidad basada en intereses visitando la{" "}
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noreferrer">
            configuración de anuncios de Google
          </a>
          . También puedes gestionar las cookies de proveedores terceros en{" "}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer">
            aboutads.info
          </a>
          .
        </li>
        <li>
          <strong>Google Analytics:</strong> usamos herramientas de medición de
          Google para entender el uso del sitio de forma agregada (páginas vistas,
          tiempo de visita, origen del tráfico). Estos datos no te identifican
          directamente.
        </li>
        <li>
          <strong>Cookies técnicas:</strong> necesarias para la navegación, la
          seguridad y funciones como recordar tus favoritos o la moneda de
          visualización.
        </li>
      </ul>
      <p>
        Puedes bloquear o eliminar las cookies desde la configuración de tu
        navegador; algunas funciones del sitio podrían dejar de estar disponibles.
      </p>

      <h2 className="pt-4 font-display text-xl font-bold">6. Conservación de los datos</h2>
      <p>
        Conservamos los datos de tus solicitudes mientras dure la relación comercial
        y durante los plazos que exija la normativa fiscal y comercial dominicana.
        Los datos de navegación se conservan de forma agregada o por los periodos
        que definan las herramientas de medición utilizadas.
      </p>

      <h2 className="pt-4 font-display text-xl font-bold">7. Tus derechos</h2>
      <p>
        Puedes solicitar en cualquier momento el acceso, la rectificación, la
        actualización o la eliminación de tus datos personales, así como oponerte a
        su uso para comunicaciones comerciales. Escríbenos por WhatsApp al{" "}
        {SITE.whatsappDisplay} indicando tu nombre y tu solicitud; la atendemos sin
        costo.
      </p>

      <h2 className="pt-4 font-display text-xl font-bold">8. Enlaces a otros sitios</h2>
      <p>
        Este sitio enlaza a plataformas externas (por ejemplo, las casas de subasta
        en EE. UU., WhatsApp y redes sociales). No somos responsables de las
        prácticas de privacidad de esos sitios; te recomendamos revisar sus
        políticas.
      </p>

      <h2 className="pt-4 font-display text-xl font-bold">9. Cambios en esta política</h2>
      <p>
        Podemos actualizar esta política cuando cambien nuestros procesos o la
        normativa aplicable. La versión vigente será siempre la publicada en esta
        página, con su fecha de actualización.
      </p>
    </ContentPage>
  );
}
