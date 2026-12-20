"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const TEAM_PHOTOS = Array.from({ length: 8 }, (_, i) => ({
  src: `/images/equipo/equipo-${i + 1}.jpg`,
  alt: "Equipo de Valcron Motors Group en el dealer de Santo Domingo Este",
}));

export default function HomeTeam() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);

  function scrollBySlide(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.querySelector<HTMLElement>("[data-slide]");
    const width = slide ? slide.offsetWidth : track.clientWidth;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (direction === 1 && track.scrollLeft >= maxScroll - 8) {
      track.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    if (direction === -1 && track.scrollLeft <= 8) {
      track.scrollTo({ left: maxScroll, behavior: "smooth" });
      return;
    }
    track.scrollBy({ left: direction * width, behavior: "smooth" });
  }

  useEffect(() => {
    const timer = setInterval(() => {
      if (!pausedRef.current) scrollBySlide(1);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Conoce al equipo que te atiende
            </h2>
            <p className="mt-2 text-base leading-7 text-slate-600">
              Equipo real en nuestro dealer de Santo Domingo Este: personas de
              carne y hueso que te atienden en persona y por WhatsApp durante
              todo el proceso de importación.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollBySlide(-1)}
              aria-label="Foto anterior del equipo"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition hover:border-[#0b3d91] hover:text-[#0b3d91]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBySlide(1)}
              aria-label="Foto siguiente del equipo"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition hover:border-[#0b3d91] hover:text-[#0b3d91]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onPointerEnter={() => {
            pausedRef.current = true;
          }}
          onPointerLeave={() => {
            pausedRef.current = false;
          }}
          onTouchStart={() => {
            pausedRef.current = true;
          }}
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TEAM_PHOTOS.map((photo) => (
            <figure
              key={photo.src}
              data-slide
              className="relative h-36 w-[28%] shrink-0 snap-start overflow-hidden rounded-2xl sm:h-40 sm:w-[calc(25%-0.75rem)] lg:h-[180px] lg:w-[calc(16.666%-0.84rem)]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 17vw, (min-width: 640px) 25vw, 28vw"
                className="object-cover"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
