"use client";

import Image from "next/image";
import { useRef } from "react";
import { Camera, ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import { GALLERY } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

export function GalleryStrip() {
  const stripRef = useRef<HTMLDivElement>(null);

  function scrollStrip(direction: -1 | 1) {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    stripRef.current?.scrollBy({
      left: direction * 304,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <section
      aria-labelledby="gallery-title"
      className="overflow-hidden py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-1 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-forest-800">
              <Camera size={15} aria-hidden="true" />
              The house noticeboard
            </p>
            <h2
              id="gallery-title"
              className="text-3xl font-extrabold text-forest-dark sm:text-4xl"
            >
              Postcards from the house
            </h2>
            <p className="mt-1 max-w-xl text-sm text-gray-600 sm:text-base">
              Six frames from campus festivals, ridge trails, monsoon treks and
              the desk where half the house studies after midnight.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <p className="hidden items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-forest-800 sm:flex">
              <MoveHorizontal size={13} aria-hidden="true" />
              Scroll or swipe
            </p>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => scrollStrip(-1)}
                aria-label="Scroll gallery left"
                className="grid h-9 w-9 place-items-center rounded-lg border-2 border-forest-base bg-sand-card text-forest-dark shadow-tactile-sm transition-colors hover:bg-sand-100"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollStrip(1)}
                aria-label="Scroll gallery right"
                className="grid h-9 w-9 place-items-center rounded-lg border-2 border-forest-base bg-sand-card text-forest-dark shadow-tactile-sm transition-colors hover:bg-sand-100"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <Reveal>
        <div
          ref={stripRef}
          role="region"
          aria-label="Photo gallery, scroll horizontally"
          tabIndex={0}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:px-6 lg:px-8"
        >
          {GALLERY.map((item, index) => (
            <figure
              key={item.image}
              data-cursor-label="Snapshot"
              className={`group w-[248px] shrink-0 snap-start sm:w-[280px] ${
                index % 2 === 0 ? "sm:mt-0" : "sm:mt-6"
              }`}
            >
              <div className="relative overflow-hidden rounded-2xl border-2 border-forest-dark bg-white p-2 shadow-tactile transition-transform duration-300 group-hover:-translate-y-1">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-sand-200">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="280px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-2 top-2 rounded border border-forest-dark bg-ochre-400/95 px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider text-forest-dark stamp-l">
                    {item.stamp}
                  </span>
                </div>
                <figcaption className="flex items-center justify-between gap-2 px-1 pb-0.5 pt-2">
                  <span className="text-xs font-bold text-forest-dark">
                    {item.caption}
                  </span>
                  <span className="font-mono text-[9px] text-gray-500">
                    {String(index + 1).padStart(2, "0")}/06
                  </span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
