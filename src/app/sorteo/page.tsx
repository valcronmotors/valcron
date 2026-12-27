import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { PageContainer, Section } from "@/components/public/layout";
import { SorteoCountdown } from "@/components/public/SorteoCountdown";
import { SorteoForm } from "@/components/public/SorteoForm";
import { absoluteUrl, publicPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

/**
 * ÚNICA fuente del sorteo: premio(s), fechas y cuenta. Para cambiar el
 * premio o las fechas se edita solo esta constante.
 * - Premio: 3 premios en combustible (RD$10,000 / RD$5,000 / RD$2,000).
 * - Registro: del 30 de diciembre de 2026 al 10 de enero de 2027.
 * - Sorteo: en vivo el domingo 10 de enero de 2027 (día de cierre) por Instagram.
 * - drawAtIso: momento objetivo de la cuenta regresiva (10-ene-2027,
 *   8:00 p. m., hora de República Dominicana, UTC-4). Si cambia la hora
 *   del en vivo, se ajusta aquí y la cuenta regresiva la sigue.
 */
export const SORTEO_CONFIG = {
  /**
   * Interruptor de visibilidad pública: con `visible: false` la ruta
   * /sorteo redirige a la home y la banda de la home no se renderiza.
   * La página, el formulario y los registros quedan intactos; para
   * restaurar, basta volver a poner `visible: true`.
   */
  visible: false,
  prizes: [
    { place: "1.º premio", short: "1.º", amount: "RD$10,000" },
    { place: "2.º premio", short: "2.º", amount: "RD$5,000" },
    { place: "3.º premio", short: "3.º", amount: "RD$2,000" },
  ],
  totalAmount: "RD$17,000",
  prizeConcept: "en combustible",
  registrationOpensLabel: "30 de diciembre de 2026",
  registrationClosesLabel: "domingo 10 de enero de 2027",
  registrationRangeLabel: "del 30 de diciembre de 2026 al 10 de enero de 2027",
  drawDateLabel: "domingo 10 de enero de 2027",
  drawLine: "Sorteo en vivo: domingo 10 de enero de 2027 por Instagram",
  drawAtIso: "2027-01-10T20:00:00-04:00",
  instagramHandle: SITE.instagramHandle,
  instagramUrl: SITE.instagramUrl,
} as const;

const SORTEO_IMAGE = "/sorteo/anuncio-sorteo.jpg";

const baseMetadata = publicPageMetadata({
  title: "Sorteo de combustible",
  description:
    "Participa en el sorteo de Valcron Motors: 3 premios en combustible (RD$10,000, RD$5,000 y RD$2,000). Sigue a @valcronmotorsgroup, regístrate del 30 de diciembre al 10 de enero y mira el en vivo el domingo 10 de enero de 2027.",
  path: "/sorteo",
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    images: [
      {
        url: absoluteUrl(SORTEO_IMAGE),
        width: 1080,
        height: 1920,
        alt: "Sorteo Valcron Motors — RD$17,000 en combustible",
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [absoluteUrl(SORTEO_IMAGE)],
  },
};

const NAVY = "#0a2a5e";
const ORANGE = "#e85d04";
const ORANGE_DARK = "#c44d03";

const systemButton =
  "inline-flex h-[3.25rem] items-center justify-center rounded-[0.75rem] px-7 text-[0.9375rem] font-bold transition";

const shareText = `Participa en el sorteo de Valcron Motors: ${SORTEO_CONFIG.totalAmount} en combustible en 3 premios. Regístrate gratis aquí: ${SITE.url}/sorteo`;
const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

function IconBadge({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white"
      style={{ backgroundColor: ORANGE }}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function InstagramIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FormIcon() {
  return (
    <svg {...iconProps}>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4.5V3h6v1.5" />
      <path d="M9 11h6M9 15h4" />
    </svg>
  );
}

function LiveIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M10 8.5v7l6-3.5z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg {...iconProps} className="shrink-0" style={{ color: ORANGE_DARK }}>
      <path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg {...iconProps} className="shrink-0" style={{ color: ORANGE_DARK }}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg {...iconProps} className="shrink-0" style={{ color: ORANGE_DARK }}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg {...iconProps} className="shrink-0" style={{ color: ORANGE_DARK }}>
      <path d="M4 21V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v15" />
      <path d="M16 9h3a1 1 0 0 1 1 1v11" />
      <path d="M2 21h20" />
      <path d="M8 8h2M8 12h2M8 16h2" />
    </svg>
  );
}

export default function SorteoPage() {
  if (!SORTEO_CONFIG.visible) {
    redirect("/");
  }

  const {
    prizes,
    totalAmount,
    prizeConcept,
    registrationOpensLabel,
    registrationClosesLabel,
    registrationRangeLabel,
    drawDateLabel,
    drawLine,
    drawAtIso,
  } = SORTEO_CONFIG;

  return (
    <>
      {/* ——— Hero ——— */}
      <section
        className="relative overflow-hidden text-white"
        style={{
          backgroundColor: NAVY,
          backgroundImage:
            "radial-gradient(52rem 30rem at 85% -10%, rgba(232,93,4,0.28), transparent 60%), radial-gradient(40rem 26rem at -10% 110%, rgba(255,255,255,0.08), transparent 55%)",
        }}
      >
        <PageContainer className="py-14 md:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
                Valcron Motors Group · Santo Domingo Este
              </p>
              <h1 className="mt-4 font-display font-bold uppercase leading-[0.92] tracking-tight text-[clamp(4rem,13vw,7.5rem)]">
                Sorteo
              </h1>
              <p
                className="mt-4 font-display font-bold uppercase leading-[1.02] tracking-tight text-[clamp(1.75rem,5.4vw,3.4rem)]"
                style={{ color: ORANGE }}
              >
                {totalAmount}
                <span className="block text-white">en combustible</span>
              </p>
              <p className="mt-5 max-w-xl text-[length:var(--text-body-lg)] leading-relaxed text-white/85">
                Tres premios {prizeConcept} para nuestros seguidores de
                Instagram. Participar es gratis: sigue la cuenta, regístrate
                en esta página y mira el en vivo.
              </p>

              <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
                {prizes.map((prize, index) => (
                  <div
                    key={prize.place}
                    className={`border bg-white/[0.06] px-4 py-4 ${
                      index === 0
                        ? "border-[#e85d04] shadow-[0_0_0_1px_#e85d04]"
                        : "border-white/15"
                    }`}
                    style={{ borderRadius: "var(--radius-card)" }}
                  >
                    <p
                      className="text-[10px] font-semibold uppercase tracking-[0.14em]"
                      style={{ color: ORANGE }}
                    >
                      {prize.place}
                    </p>
                    <p
                      className={`mt-1.5 font-display font-bold tracking-tight ${
                        index === 0 ? "text-2xl md:text-[1.7rem]" : "text-xl md:text-2xl"
                      }`}
                    >
                      {prize.amount}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-9 font-display text-xl font-semibold md:text-2xl">
                {drawLine}
              </p>
              <div className="mt-5">
                <SorteoCountdown
                  targetIso={drawAtIso}
                  instagramUrl={SORTEO_CONFIG.instagramUrl}
                  instagramHandle={SORTEO_CONFIG.instagramHandle}
                />
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#registro"
                  className={`${systemButton} text-white hover:brightness-110`}
                  style={{ backgroundColor: ORANGE }}
                >
                  Quiero participar
                </a>
                <a
                  href={SORTEO_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`${systemButton} border border-white/40 text-white hover:bg-white/10`}
                >
                  Seguir a {SORTEO_CONFIG.instagramHandle}
                </a>
                <a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp"
                >
                  Compartir por WhatsApp
                </a>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[330px] lg:max-w-[360px]">
              <div
                className="overflow-hidden shadow-[0_36px_80px_-24px_rgba(0,0,0,0.65)] ring-1 ring-white/20 lg:rotate-2"
                style={{ borderRadius: "var(--radius-card)" }}
              >
                <Image
                  src={SORTEO_IMAGE}
                  alt="Anuncio oficial del sorteo de Valcron Motors: RD$17,000 en combustible en 3 premios"
                  width={1080}
                  height={1920}
                  priority
                  sizes="(min-width: 1024px) 360px, 330px"
                  className="h-auto w-full"
                />
              </div>
              <p className="mt-4 text-center text-xs text-white/60">
                Registro abierto {registrationRangeLabel}.
              </p>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* ——— Franja de confianza ——— */}
      <section className="border-b border-[#e4e6ea] bg-white">
        <PageContainer className="py-5">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium text-[#3a3d42]">
            <li className="flex items-center gap-2.5">
              <BuildingIcon />
              Valcron Motors Group
            </li>
            <li className="flex items-center gap-2.5">
              <PinIcon />
              Santo Domingo Este
            </li>
            <li className="flex items-center gap-2.5">
              <ClockIcon />
              L-V 10AM-8PM · S 10AM-3PM
            </li>
            <li>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 transition hover:text-[#08090b]"
              >
                <PhoneIcon />
                WhatsApp {SITE.whatsappDisplay}
              </a>
            </li>
          </ul>
        </PageContainer>
      </section>

      {/* ——— Cómo participar ——— */}
      <Section>
        <PageContainer>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#08090b] md:text-3xl">
            Cómo participar
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article
              className="border border-[#e4e6ea] bg-white p-6 shadow-[0_10px_30px_-18px_rgba(10,42,94,0.25)]"
              style={{ borderRadius: "var(--radius-card)" }}
            >
              <div className="flex items-center justify-between">
                <IconBadge>
                  <InstagramIcon />
                </IconBadge>
                <span className="font-display text-4xl font-bold text-[#eef0f3]">1</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-[#08090b]">
                Sigue la cuenta
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#676a70]">
                Entra a Instagram y sigue a {SORTEO_CONFIG.instagramHandle}. Es
                un requisito para ganar: antes de entregar cada premio
                verificamos que el ganador sea seguidor de la cuenta.
              </p>
              <a
                href={SORTEO_CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-5"
              >
                Ir a Instagram
              </a>
            </article>
            <article
              className="border border-[#e4e6ea] bg-white p-6 shadow-[0_10px_30px_-18px_rgba(10,42,94,0.25)]"
              style={{ borderRadius: "var(--radius-card)" }}
            >
              <div className="flex items-center justify-between">
                <IconBadge>
                  <FormIcon />
                </IconBadge>
                <span className="font-display text-4xl font-bold text-[#eef0f3]">2</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-[#08090b]">
                Regístrate aquí
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#676a70]">
                Completa el formulario de esta página con tu nombre, tu
                WhatsApp y tu usuario de Instagram. El registro abre el{" "}
                {registrationOpensLabel} y cierra el {registrationClosesLabel},
                antes del en vivo. Es un solo registro por persona: con tu
                número de WhatsApp basta.
              </p>
              <a href="#registro" className="btn-secondary mt-5">
                Ir al formulario
              </a>
            </article>
            <article
              className="border border-[#e4e6ea] bg-white p-6 shadow-[0_10px_30px_-18px_rgba(10,42,94,0.25)]"
              style={{ borderRadius: "var(--radius-card)" }}
            >
              <div className="flex items-center justify-between">
                <IconBadge>
                  <LiveIcon />
                </IconBadge>
                <span className="font-display text-4xl font-bold text-[#eef0f3]">3</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-[#08090b]">
                Mira el en vivo
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#676a70]">
                El {drawDateLabel} haremos un en vivo en Instagram y
                sacaremos a los 3 ganadores entre todas las personas
                registradas. Conéctate para verlo en directo.
              </p>
            </article>
          </div>
        </PageContainer>
      </Section>

      {/* ——— Los premios ——— */}
      <Section tight className="bg-[#f7f8fa]">
        <PageContainer>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#08090b] md:text-3xl">
            Los premios
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#676a70]">
            Hay 3 premios {prizeConcept} y 3 ganadores distintos: una misma
            persona no puede ganar dos premios.
          </p>
          <div className="mt-8 grid items-stretch gap-4 md:grid-cols-3">
            {prizes.map((prize, index) => {
              const featured = index === 0;
              return (
                <article
                  key={prize.place}
                  className={`relative flex flex-col justify-between overflow-hidden bg-white px-6 py-7 ${
                    featured
                      ? "border-2 shadow-[0_24px_50px_-20px_rgba(196,77,3,0.45)] md:-translate-y-2"
                      : "border border-[#e4e6ea] shadow-[0_10px_30px_-18px_rgba(10,42,94,0.25)]"
                  }`}
                  style={{
                    borderRadius: "var(--radius-card)",
                    ...(featured ? { borderColor: ORANGE } : {}),
                  }}
                >
                  {featured ? (
                    <span
                      className="absolute right-5 top-5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white"
                      style={{ backgroundColor: ORANGE, borderRadius: "999px" }}
                    >
                      Premio mayor
                    </span>
                  ) : null}
                  <p
                    className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                    style={{ color: featured ? ORANGE_DARK : "#676a70" }}
                  >
                    {prize.place}
                  </p>
                  <p
                    className={`mt-3 font-display font-bold tracking-tight text-[#08090b] ${
                      featured ? "text-5xl md:text-6xl" : "text-4xl md:text-[2.6rem]"
                    }`}
                  >
                    {prize.amount}
                  </p>
                  <p className="mt-2 text-sm text-[#676a70]">{prizeConcept}</p>
                </article>
              );
            })}
          </div>
          <p className="mt-6 font-display text-lg font-semibold text-[#08090b]">
            Total a repartir: {totalAmount} {prizeConcept}.
          </p>
        </PageContainer>
      </Section>

      {/* ——— Cómo se sacan los ganadores ——— */}
      <Section tight>
        <PageContainer>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#08090b] md:text-3xl">
                Cómo se sacan los ganadores
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#3a3d42]">
                <p>
                  Los ganadores se sacan en el en vivo del {drawDateLabel} en
                  el Instagram de Valcron, a la vista de todos, entre las
                  personas que se registraron en esta página.
                </p>
                <p>
                  Se sacan 3 nombres, uno por premio, y deben ser 3 personas
                  distintas.
                </p>
              </div>
            </div>
            <aside
              className="h-fit border border-[#f3d9c8] bg-[#fdf3ec] px-6 py-6"
              style={{ borderRadius: "var(--radius-card)" }}
            >
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: ORANGE_DARK }}
              >
                Verificación antes de entregar
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#3a3d42]">
                Antes de anunciar cada premio como entregado, verificamos que
                la persona sea seguidora de {SORTEO_CONFIG.instagramHandle}:
                si no sigue la cuenta, ese nombre se descarta y se saca otro
                en el mismo en vivo.
              </p>
            </aside>
          </div>
        </PageContainer>
      </Section>

      {/* ——— Registro ——— */}
      <Section tight className="bg-[#f7f8fa]" id="registro">
        <PageContainer>
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div>
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: ORANGE_DARK }}
              >
                Registro abierto {registrationRangeLabel}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#08090b] md:text-4xl">
                Regístrate y participa
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#676a70]">
                Déjanos tus datos y ya estás participando. Un solo registro
                por persona, con tu número de WhatsApp.
              </p>
              <p className="mt-5 font-display text-lg font-semibold text-[#08090b]">
                {drawLine}
              </p>
              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp mt-7"
              >
                Compartir por WhatsApp
              </a>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#676a70]">
                Invita a tus amigos: mientras más participen, más emocionante
                el en vivo.
              </p>
            </div>
            <SorteoForm
              instagramUrl={SORTEO_CONFIG.instagramUrl}
              instagramHandle={SORTEO_CONFIG.instagramHandle}
              drawLine={drawLine}
            />
          </div>
        </PageContainer>
      </Section>

      {/* ——— Entrega ——— */}
      <Section tight>
        <PageContainer>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#08090b] md:text-3xl">
            Entrega del premio
          </h2>
          <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-[#3a3d42]">
            <p>
              Contactaremos a cada ganador por el WhatsApp que dejó en su
              registro. La entrega se hace en persona en nuestro dealer en
              Santo Domingo Este ({SITE.address.full}).
            </p>
            <p>
              La entrega se publica en el Instagram de Valcron, para que todos
              vean que el premio llegó a manos de su ganador.
            </p>
          </div>
        </PageContainer>
      </Section>

      {/* ——— Reglas ——— */}
      <Section tight className="bg-[#f7f8fa]">
        <PageContainer>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#08090b] md:text-3xl">
            Reglas del sorteo
          </h2>
          <ul className="mt-6 grid max-w-4xl gap-x-10 gap-y-3 md:grid-cols-2">
            {[
              "Un registro por persona: un número de WhatsApp equivale a un solo registro.",
              `Debes ser seguidor de ${SORTEO_CONFIG.instagramHandle} al momento del sorteo; se verifica antes de entregar cada premio.`,
              `Se sacan 3 ganadores distintos en el en vivo del ${drawDateLabel}; un premio por persona.`,
              "Si un ganador no cumple las reglas, se saca otro nombre en el mismo en vivo.",
              "Válido solo en República Dominicana.",
              `Registro abierto ${registrationRangeLabel}, hasta el momento del sorteo en vivo.`,
              "La entrega del premio es en el dealer Valcron Motors, Santo Domingo Este, y se publica en Instagram.",
            ].map((rule) => (
              <li
                key={rule}
                className="flex gap-3 text-sm leading-relaxed text-[#3a3d42]"
              >
                <span
                  className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: ORANGE }}
                  aria-hidden="true"
                />
                {rule}
              </li>
            ))}
          </ul>
        </PageContainer>
      </Section>

      {/* ——— Barra fija móvil ——— */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 px-3 pt-2.5 lg:hidden"
        style={{
          backgroundColor: NAVY,
          paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))",
        }}
      >
        <a
          href="#registro"
          className={`${systemButton} w-full text-white hover:brightness-110`}
          style={{ backgroundColor: ORANGE }}
        >
          Quiero participar
        </a>
      </div>
      <div className="h-20 lg:hidden" aria-hidden="true" />
    </>
  );
}
