import type { Metadata } from "next";
import Image from "next/image";
import { EventsHub } from "@/components/teams/EventsHub";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Events & Communities",
  description:
    "Upcoming Namdapha House events, all 11 student-run communities with leads and meeting times, and the house leaderboard.",
  alternates: { canonical: "/events" },
  openGraph: {
    title: "Events & Communities | Namdapha House",
    description:
      "Upcoming events, all 11 communities, and the filterable Namdapha House leaderboard.",
    url: `${SITE_URL}/events`,
    images: [{ url: "/images/namdapha-river.webp", alt: "Namdapha River" }],
  },
  robots: { index: false, follow: false },
};

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-charcoal text-ivory">
      <section className="relative isolate overflow-hidden border-b border-border-dark py-16 sm:py-20">
        <Image
          src="/images/namdapha-river.webp"
          alt="Namdapha River with forested mountains behind"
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
            Calendar, clubs &amp; standings
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,5.5vw,4rem)] font-medium leading-[1.05] text-saffron">
            Events &amp; communities
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ivory/90">
            Join an upcoming event, browse all 11 student-run tribes with leads
            and meeting times, and check the house leaderboard.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <EventsHub />
      </section>
    </div>
  );
}
