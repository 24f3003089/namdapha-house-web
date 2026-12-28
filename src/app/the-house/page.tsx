import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, Eye, Feather, ShieldCheck, Trees, Waves } from "lucide-react";
import { BIODIVERSITY, HOUSE, PILLARS, WHATSAPP_URL } from "@/content/site";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "The House",
  description:
    "The story, four pillars, and verified wildlife heritage of Namdapha House — named after Namdapha National Park in Arunachal Pradesh.",
  alternates: { canonical: "/the-house" },
  openGraph: {
    title: "The House | Namdapha House",
    description:
      "The story, four pillars, and verified wildlife heritage of Namdapha House.",
    url: `${SITE_URL}/the-house`,
    images: [{ url: "/images/namdapha-peaks.webp", alt: "Peaks near Deban in Namdapha National Park" }],
  },
  robots: { index: false, follow: false },
};

const PILLAR_ICONS = [ShieldCheck, Compass, Trees, Eye] as const;
const SPECIES_ICONS = [Eye, Waves, Trees, Feather] as const;

export default function TheHousePage() {
  return (
    <div className="bg-charcoal text-ivory">
      {/* Header Banner */}
      <section className="relative isolate overflow-hidden border-b border-border-dark py-16 sm:py-20">
        <Image
          src="/images/namdapha-peaks.webp"
          alt="Eastern Himalayan peaks above Namdapha near Deban, Arunachal Pradesh"
          fill
          priority
          sizes="100vw"
          className="photo-grade-hero object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(24,15,13,0.96) 0%, rgba(24,15,13,0.72) 55%, rgba(24,15,13,0.5) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            <span className="h-[2px] w-8 bg-gold-300" aria-hidden="true" />
            Our identity
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,5.5vw,4rem)] font-medium leading-[1.05] text-saffron">
            The House
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ivory/90">
            Named after Namdapha National Park in Changlang district, Arunachal
            Pradesh ({HOUSE.coords}). Established in {HOUSE.founded}, our student
            house turns an online degree into a nationwide community built around
            mutual support.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-primary-dark"
            >
              Join WhatsApp
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <Link href="/council" className="btn btn-secondary-dark">
              Meet the council
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* One Unified Card Grid (Pillars + Verified Species Facts) */}
      <section
        aria-labelledby="house-grid-title"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="mb-8">
          <h2
            id="house-grid-title"
            className="font-display text-[clamp(1.875rem,3.2vw,2.5rem)] font-medium text-ivory"
          >
            Pillars &amp; biodiversity heritage
          </h2>
          <p className="mt-2 max-w-2xl text-[16px] text-muted-dark">
            Four community principles paired with four real species documented in
            Namdapha National Park.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] ?? ShieldCheck;
            return (
              <article key={pillar.number} className="card-dark flex flex-col">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gold-500/12 text-saffron">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="tag border border-border-dark bg-charcoal text-gold-300">
                    Pillar {pillar.number}
                  </span>
                </div>
                <h3 className="font-display text-[22px] font-medium text-ivory">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-dark">
                  {pillar.blurb}
                </p>
              </article>
            );
          })}

          {BIODIVERSITY.map((species, idx) => {
            const Icon = SPECIES_ICONS[idx] ?? Eye;
            return (
              <article key={species.name} className="card-dark flex flex-col">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gold-500/12 text-saffron">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="tag border border-border-dark bg-charcoal text-muted-dark">
                    {species.tag}
                  </span>
                </div>
                <h3 className="font-display text-[22px] font-medium text-ivory">
                  {species.name}
                </h3>
                <p className="mt-0.5 font-display text-sm italic text-gold-300">
                  {species.scientific}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-dark">
                  {species.note}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
