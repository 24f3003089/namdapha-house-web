"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { HERO_SLIDES, HOUSE, WHATSAPP_URL } from "@/content/site";

export function HomeHero() {
  const [index, setIndex] = useState(0);
  const active = HERO_SLIDES[index];

  function slide(delta: number) {
    setIndex((curr) => (curr + delta + HERO_SLIDES.length) % HERO_SLIDES.length);
  }

  return (
    <section
      aria-labelledby="home-hero-title"
      className="relative isolate flex min-h-[clamp(580px,74vh,840px)] flex-col justify-between overflow-hidden bg-charcoal"
    >
      {/* Real Namdapha National Park photography with warm documentary grade */}
      <Image
        key={active.src}
        src={active.src}
        alt={active.alt}
        fill
        priority
        sizes="100vw"
        quality={90}
        className="photo-grade-hero object-cover object-center transition-opacity duration-300"
      />

      {/* Directional dark scrim ensuring high text contrast across all 3 photos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(22,13,10,0.97) 0%, rgba(34,18,13,0.82) 32%, rgba(53,27,16,0.34) 64%, rgba(24,15,13,0.28) 100%), linear-gradient(180deg, rgba(24,15,13,0.65) 0%, transparent 35%, rgba(24,15,13,0.85) 100%)",
        }}
      />

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            <span className="h-[2px] w-8 bg-gold-300" aria-hidden="true" />
            {HOUSE.name} · {HOUSE.subbrand.replace(/\s+/g, "")}
          </p>

          {/* Single main display headline */}
          <h1
            id="home-hero-title"
            className="text-gold-emboss mt-5 w-fit font-display text-[clamp(3.25rem,8.5vw,6.25rem)] font-medium leading-[0.98] tracking-[0.01em]"
          >
            NAMDAPHA
          </h1>

          <p className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] italic leading-tight text-ivory">
            {HOUSE.tagline}
          </p>

          <p className="mt-5 max-w-[490px] text-[17px] leading-relaxed text-ivory/90">
            Find a study group, join a club or meet fellow IIT&nbsp;Madras BS
            students at our next house event.
          </p>

          {/* Primary Join Button + Secondary Resources Button (per Audit PDF) */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-primary-dark"
            >
              Join the house
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <Link href="/resources" className="btn btn-secondary-dark">
              Student resources
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Photo Caption & Slide Controls */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 pb-7 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2 text-sm text-ivory/90">
          <MapPin size={17} className="shrink-0 text-saffron" aria-hidden="true" />
          <span aria-live="polite" className="truncate">
            {active.caption}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <span className="mr-1 hidden font-mono text-xs tracking-[0.18em] text-ivory/85 sm:inline">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(HERO_SLIDES.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => slide(-1)}
            aria-label="Previous photograph"
            className="grid h-11 w-11 place-items-center rounded-full border border-ivory/45 bg-charcoal/55 text-ivory transition-colors hover:border-saffron hover:bg-espresso hover:text-saffron"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => slide(1)}
            aria-label="Next photograph"
            className="grid h-11 w-11 place-items-center rounded-full border border-ivory/45 bg-charcoal/55 text-ivory transition-colors hover:border-saffron hover:bg-espresso hover:text-saffron"
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
