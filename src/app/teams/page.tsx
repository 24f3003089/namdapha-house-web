import type { Metadata } from "next";
import Image from "next/image";
import { TeamsDirectory } from "@/components/teams/TeamsDirectory";
import { EmberCanvas } from "@/components/fx/EmberCanvas";
import { HOUSE } from "@/content/site";

export const metadata: Metadata = {
  title: "Teams & Domains",
  description:
    "Explore the eleven student-run teams, upcoming arena events, and activity leaderboard of Namdapha House (IIT Madras BS Degree Programme).",
};

export default function TeamsPage() {
  return (
    <div className="min-h-screen bg-charcoal text-ivory">
      <section className="relative isolate overflow-hidden border-b border-oxblood/80 py-16 sm:py-20">
        <Image
          src="/images/namdapha-arena-river.png"
          alt="Winding rainforest river illuminated by warm golden sunbeams"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.44] contrast-[1.08]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/80"
        />
        <EmberCanvas count={22} className="absolute inset-0 h-full w-full" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">
            <span className="h-px w-8 bg-ember" aria-hidden="true" />
            Expedition Roster · Domains &amp; Arena
          </p>
          <h1 className="text-gold-emboss mt-3 font-display text-4xl font-bold uppercase tracking-[0.08em] sm:text-5xl lg:text-6xl">
            House Teams
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
            {HOUSE.communities} student-run tribes spanning engineering, poetry,
            esports, quizzing, art, hardware, and WebOps. Pick your squad and
            earn verified house points.
          </p>
        </div>
      </section>

      <section className="texture-dark-topo mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <TeamsDirectory />
      </section>
    </div>
  );
}
