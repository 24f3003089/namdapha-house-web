import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Cpu,
  Feather,
  Gamepad2,
  Mic,
  Palette,
  Trophy,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const BENTO_CLUBS = [
  {
    name: "Tech & Geek Squad",
    tag: "AI · Code · WebOps",
    blurb:
      "Weekly build sprints, ML reading circles, hackathons, and the engineers behind the Namdapha House portal.",
    icon: Code2,
    span: "md:col-span-2",
    href: "/teams?filter=Tech",
    highlight: true,
  },
  {
    name: "Cultural & Arts",
    tag: "Pulse of Arts · Music",
    blurb:
      "Photography, design, music nights, and Paradox stage contingents across ten regions.",
    icon: Palette,
    span: "md:col-span-1",
    href: "/teams?filter=Creative",
  },
  {
    name: "Esports & Arena",
    tag: "BGMI · Valorant · Clanforge",
    blurb:
      "Squad scrimmages, bracket tournaments, and inter-house championship rivalries.",
    icon: Gamepad2,
    span: "md:col-span-1",
    href: "/teams?filter=Esports",
  },
  {
    name: "Literary & Oratory",
    tag: "Kavya · The Podium",
    blurb:
      "Bilingual poetry slams, micro-prose circles, JAM sessions, and sharp inter-house debates.",
    icon: Feather,
    span: "md:col-span-1",
    href: "/teams?filter=Creative",
  },
  {
    name: "Strategy & Quizzing",
    tag: "Knights64 · Trivia Titans",
    blurb:
      "Late-night chess blitz arenas, puzzle leagues, and rapid-fire academic & pop quizzes.",
    icon: Trophy,
    span: "md:col-span-1",
    href: "/teams?filter=Sports",
  },
  {
    name: "ElectroSphere",
    tag: "ES · IoT · Hardware",
    blurb:
      "Dedicated community for Electronic Systems students building circuits, firmware and labs together.",
    icon: Cpu,
    span: "md:col-span-1",
    href: "/teams?filter=Tech",
  },
  {
    name: "Campus & Stage Voices",
    tag: "Events · Townhalls",
    blurb:
      "Hosts, anchors, moderators, and community storytellers bringing every online meetup alive.",
    icon: Mic,
    span: "md:col-span-2",
    href: "/council",
  },
] as const;

export function CommunitiesBento() {
  return (
    <section
      aria-labelledby="communities-bento-title"
      className="relative overflow-hidden border-b border-oxblood/50 bg-[#140c0a] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">
              <span className="h-px w-8 bg-ember" aria-hidden="true" />
              03 · Communities &amp; Clubs
            </p>
            <h2
              id="communities-bento-title"
              className="mt-2 font-display text-3xl font-bold tracking-wide text-ivory sm:text-4xl"
            >
              Eleven tribes. One canopy.
            </h2>
          </div>
          <Link
            href="/teams"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-saffron transition-colors hover:text-saffron-soft"
          >
            Explore all domains
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {BENTO_CLUBS.map((club, idx) => {
            const Icon = club.icon;
            return (
              <Reveal key={club.name} delay={idx * 55} className={club.span}>
                <Link
                  href={club.href}
                  data-cursor-label="Explore"
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-300 ${
                    "highlight" in club && club.highlight
                      ? "border-saffron/40 bg-gradient-to-br from-[#2d1612] via-[#21120f] to-[#180f0d] hover:border-saffron/80"
                      : "border-oxblood/60 bg-charcoal-soft/90 hover:border-saffron/55 hover:bg-charcoal-elevated/90"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-saffron/25 bg-oxblood/30 text-saffron transition-transform duration-300 group-hover:scale-105 group-hover:bg-ember/20">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/50">
                      {club.tag}
                    </span>
                  </div>

                  <div className="mt-8">
                    <h3 className="font-display text-lg font-bold tracking-wide text-ivory transition-colors group-hover:text-saffron sm:text-xl">
                      {club.name}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-ivory/68">
                      {club.blurb}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-saffron-soft">
                      Open domain
                      <ArrowRight
                        size={13}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
