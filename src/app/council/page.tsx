import type { Metadata } from "next";
import Image from "next/image";
import { CouncilRoster } from "@/components/council/CouncilRoster";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Council & Legacy",
  description:
    "Elected Namdapha House council terms, house timeline, and regional chapter coordinators across India.",
  alternates: { canonical: "/council" },
  openGraph: {
    title: "Council & Legacy | Namdapha House",
    description:
      "Elected Namdapha House council terms, house timeline, and regional chapter coordinators.",
    url: `${SITE_URL}/council`,
    images: [{ url: "/images/namdapha-forest.webp", alt: "Namdapha National Park" }],
  },
  robots: { index: false, follow: false },
};

export default function CouncilPage() {
  return (
    <div className="min-h-screen bg-charcoal text-ivory">
      <section className="relative isolate overflow-hidden border-b border-border-dark py-16 sm:py-20">
        <Image
          src="/images/namdapha-forest.webp"
          alt="Namdapha National Park ridges and forest canopy"
          fill
          priority
          sizes="100vw"
          className="photo-grade-hero object-cover object-center opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(24,15,13,0.96) 0%, rgba(24,15,13,0.74) 55%, rgba(24,15,13,0.55) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            <span className="h-[2px] w-8 bg-gold-300" aria-hidden="true" />
            Governance &amp; legacy
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,5.5vw,4rem)] font-medium leading-[1.05] text-saffron">
            Council
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ivory/90">
            Elected student officers, term archives from 2024 to 2026, house
            milestones, and regional chapter coordinators.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <CouncilRoster />
      </section>
    </div>
  );
}
