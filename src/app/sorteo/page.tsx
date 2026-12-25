import { PageContainer, Section } from "@/components/public/layout";
import { SorteoForm } from "@/components/public/SorteoForm";
import { publicPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

/**
 * ÚNICA fuente del sorteo: premio(s), fechas y cuenta. Para cambiar el
 * premio o las fechas se edita solo esta constante.
 * - Premio: 3 premios en combustible (RD$10,000 / RD$5,000 / RD$2,000).
 * - Registro: del 30 de diciembre de 2026 al 10 de enero de 2027.
 * - Sorteo: en vivo el domingo 10 de enero de 2027 (día de cierre) por Instagram.
 */
export const SORTEO_CONFIG = {
  prizes: [
    { place: "1.º premio", short: "1.º", amount: "RD$10,000" },
    { place: "2.º premio", short: "2.º", amount: "RD$5,000" },
    { place: "3.º premio", short: "3.º", amount: "RD$2,000" },
  ],
  prizeConcept: "en combustible",
  registrationOpensLabel: "30 de diciembre de 2026",
  registrationClosesLabel: "domingo 10 de enero de 2027",
  registrationRangeLabel: "del 30 de diciembre de 2026 al 10 de enero de 2027",
  drawDateLabel: "domingo 10 de enero de 2027",
  drawLine: "Sorteo en vivo: domingo 10 de enero de 2027 por Instagram",
  instagramHandle: SITE.instagramHandle,
  instagramUrl: SITE.instagramUrl,
} as const;

export const metadata = publicPageMetadata({
  title: "Sorteo de combustible",
  description:
    "Participa en el sorteo de Valcron Motors: 3 premios en combustible (RD$10,000, RD$5,000 y RD$2,000). Sigue a @valcronmotorsgroup, regístrate del 30 de diciembre al 10 de enero y mira el en vivo el domingo 10 de enero de 2027.",
  path: "/sorteo",
});

const NAVY = "#0a2a5e";
const ORANGE = "#e85d04";

export default function SorteoPage() {
  const {
    prizes,
    prizeConcept,
    registrationOpensLabel,
    registrationClosesLabel,
    registrationRangeLabel,
    drawDateLabel,
    drawLine,
  } = SORTEO_CONFIG;

  return (
    <>
      {/* ——— Hero ——— */}
      <section style={{ backgroundColor: NAVY }} className="text-white">
        <PageContainer className="py-14 md:py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
            Valcron Motors Group · Santo Domingo Este
          </p>
          <h1 className="display-lg mt-3 font-display font-bold tracking-tight">
            SORTEO
          </h1>
          <p className="mt-3 max-w-xl text-[length:var(--text-body-lg)] leading-relaxed text-white/85">
            Tres premios {prizeConcept} para nuestros seguidores de Instagram.
            Participar es gratis: sigue la cuenta, regístrate en esta página y
            mira el en vivo.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {prizes.map((prize) => (
              <div
                key={prize.place}
                className="border border-white/15 bg-white/[0.06] px-5 py-5"
                style={{ borderRadius: "var(--radius-card)" }}
              >
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                  style={{ color: ORANGE }}
                >
                  {prize.place}
                </p>
                <p className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
                  {prize.amount}
                </p>
                <p className="mt-1 text-sm text-white/70">{prizeConcept}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 font-display text-xl font-semibold md:text-2xl">
            {drawLine}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={SORTEO_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-[3.25rem] items-center justify-center rounded-[0.75rem] px-7 text-[0.9375rem] font-bold text-white transition hover:brightness-110"
              style={{ backgroundColor: ORANGE }}
            >
              Seguir a {SORTEO_CONFIG.instagramHandle}
            </a>
            <a
              href="#registro"
              className="inline-flex h-[3.25rem] items-center justify-center rounded-[0.75rem] border border-white/40 px-7 text-[0.9375rem] font-bold text-white transition hover:bg-white/10"
            >
              Registrarme
            </a>
          </div>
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
              className="border border-[#e4e6ea] bg-white p-6"
              style={{ borderRadius: "var(--radius-card)" }}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#676a70]">
                Paso 1
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#08090b]">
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
              className="border border-[#e4e6ea] bg-white p-6"
              style={{ borderRadius: "var(--radius-card)" }}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#676a70]">
                Paso 2
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#08090b]">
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
              className="border border-[#e4e6ea] bg-white p-6"
              style={{ borderRadius: "var(--radius-card)" }}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#676a70]">
                Paso 3
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#08090b]">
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
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {prizes.map((prize) => (
              <li
                key={prize.place}
                className="border border-[#e4e6ea] bg-white px-5 py-5"
                style={{ borderRadius: "var(--radius-card)" }}
              >
                <p className="font-display text-lg font-semibold text-[#08090b]">
                  {prize.short} {prize.amount}
                </p>
                <p className="mt-1 text-sm text-[#676a70]">
                  {prize.place} · {prizeConcept}
                </p>
              </li>
            ))}
          </ul>
        </PageContainer>
      </Section>

      {/* ——— Cómo se sacan los ganadores ——— */}
      <Section tight>
        <PageContainer>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#08090b] md:text-3xl">
            Cómo se sacan los ganadores
          </h2>
          <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-[#3a3d42]">
            <p>
              Los ganadores se sacan en el en vivo del {drawDateLabel} en el
              Instagram de Valcron, a la vista de todos, entre las personas
              que se registraron en esta página.
            </p>
            <p>
              Se sacan 3 nombres, uno por premio, y deben ser 3 personas
              distintas. Antes de anunciar cada premio como entregado,
              verificamos que la persona sea seguidora de{" "}
              {SORTEO_CONFIG.instagramHandle}: si no sigue la cuenta, ese
              nombre se descarta y se saca otro en el mismo en vivo.
            </p>
          </div>
        </PageContainer>
      </Section>

      {/* ——— Registro ——— */}
      <Section tight className="bg-[#f7f8fa]" id="registro">
        <PageContainer>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#08090b] md:text-3xl">
            Regístrate
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#676a70]">
            Registro abierto {registrationRangeLabel}. Déjanos tus datos y ya
            estás participando.
          </p>
          <div className="mt-6 max-w-2xl">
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
          <ul className="mt-5 max-w-3xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#3a3d42]">
            <li>Un registro por persona: un número de WhatsApp equivale a un solo registro.</li>
            <li>
              Debes ser seguidor de {SORTEO_CONFIG.instagramHandle} al momento
              del sorteo; se verifica antes de entregar cada premio.
            </li>
            <li>
              Se sacan 3 ganadores distintos en el en vivo del {drawDateLabel};
              un premio por persona.
            </li>
            <li>Si un ganador no cumple las reglas, se saca otro nombre en el mismo en vivo.</li>
            <li>Válido solo en República Dominicana.</li>
            <li>
              Registro abierto {registrationRangeLabel}, hasta el momento del
              sorteo en vivo.
            </li>
            <li>
              La entrega del premio es en el dealer Valcron Motors, Santo
              Domingo Este, y se publica en Instagram.
            </li>
          </ul>
        </PageContainer>
      </Section>
    </>
  );
}
