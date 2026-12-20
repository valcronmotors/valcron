import { PageContainer, Section, SectionHeader } from "@/components/public/layout";

const teamVideos = [
  {
    src: "/videos/ismael-presentacion.mp4",
    poster: "/videos/ismael-presentacion.jpg",
    width: 720,
    height: 1280,
    title: "Ismael se presenta",
    caption: "Nuestro administrador, en 10 segundos.",
  },
  {
    src: "/videos/ismael-confianza-1.mp4",
    poster: "/videos/ismael-confianza-1.jpg",
    width: 720,
    height: 1280,
    title: "Confianza y transparencia",
    caption: "Así trabajamos cada importación.",
  },
  {
    src: "/videos/ismael-confianza-2.mp4",
    poster: "/videos/ismael-confianza-2.jpg",
    width: 576,
    height: 1024,
    title: "Hablemos de importación",
    caption: "Lo que debes saber antes de importar.",
  },
];

export function HomeVideos() {
  return (
    <Section className="section-light bg-white" id="videos">
      <PageContainer>
        <SectionHeader
          kicker="Videos"
          title="Valcron en video"
          subtitle="Recorre el website y conoce al equipo que gestiona tu importación."
        />
        <div className="mt-8 rounded-2xl border border-[#e4e6ea] bg-[#f6f7f9] p-4 sm:p-6">
          <video
            className="mx-auto aspect-[9/16] max-h-[560px] w-auto max-w-full rounded-xl bg-black object-contain"
            src="/videos/recorrido-website.mp4"
            poster="/videos/recorrido-website.jpg"
            width={1080}
            height={1920}
            controls
            preload="none"
            playsInline
          />
          <p className="mt-4 text-center text-sm font-semibold text-[#17191d]">
            Recorrido por valcronmotors.com
          </p>
          <p className="text-center text-sm text-[#676a70]">
            Subastas en vivo, desglose de costos y programa para dealers.
          </p>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {teamVideos.map((video) => (
            <figure
              key={video.src}
              className="rounded-2xl border border-[#e4e6ea] bg-[#f6f7f9] p-4"
            >
              <video
                className="mx-auto aspect-[9/16] max-h-[420px] w-auto max-w-full rounded-xl bg-black object-contain"
                src={video.src}
                poster={video.poster}
                width={video.width}
                height={video.height}
                controls
                preload="none"
                playsInline
              />
              <figcaption className="mt-3 text-center">
                <span className="block text-sm font-semibold text-[#17191d]">
                  {video.title}
                </span>
                <span className="block text-sm text-[#676a70]">{video.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </PageContainer>
    </Section>
  );
}
