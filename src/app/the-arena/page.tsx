import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Sparkles,
  Swords,
  Trophy,
} from "lucide-react";
import { DOMAINS, HOUSE, WHATSAPP_URL } from "@/content/site";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { ArenaEvents } from "@/components/arena/ArenaEvents";
import { Leaderboard } from "@/components/arena/Leaderboard";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "The Arena",
  description:
    "The Namdapha House arena: upcoming esports, creative, tech and sports events, the eleven activity domains, and the searchable house leaderboard.",
};

const ARENA_STATS = [
  { label: "Activity domains", value: String(HOUSE.communities) },
  { label: "Events a year", value: HOUSE.events },
  { label: "City chapters", value: "10" },
] as const;

export default function TheArenaPage() {
  return (
    <div className="texture-grid pb-24 pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb current="The Arena" />

        <Reveal eager>
          <section
            aria-labelledby="arena-title"
            className="mb-12 overflow-hidden rounded-3xl border-2 border-forest-base bg-sand-card shadow-tactile"
          >
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="p-8 sm:p-12">
                <p className="inline-block rounded-full border border-blue-300 bg-blue-100 px-3 py-1 font-mono text-xs font-semibold text-blue-900">
                  Division 2.4 • Events, domains &amp; standings
                </p>
                <h1
                  id="arena-title"
                  className="mt-4 text-4xl font-extrabold leading-tight text-forest-dark sm:text-5xl"
                >
                  The Arena
                  <span className="block font-serif font-normal italic text-forest-700">
                    where house points are won
                  </span>
                </h1>
                <p className="mt-3 text-base leading-relaxed text-gray-700 sm:text-lg">
                  Eleven student-run domains, a calendar of scrimmages and slams,
                  and a leaderboard that updates with every verified event. Pick
                  a contest, hold a seat, and bring the house a point.
                </p>

                <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-forest-base/25 bg-sand-100 px-2.5 py-1 text-forest-800">
                    <Swords size={12} aria-hidden="true" />
                    {HOUSE.communities} domains
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-forest-base/25 bg-sand-100 px-2.5 py-1 text-forest-800">
                    <CalendarDays size={12} aria-hidden="true" />
                    {HOUSE.events} events a year
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-forest-base/25 bg-sand-100 px-2.5 py-1 text-forest-800">
                    <MapPin size={12} aria-hidden="true" />
                    Online + city chapters
                  </span>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="#events"
                    className="btn border-forest-dark bg-forest-base px-5 py-3 text-sm text-sand-50 shadow-tactile hover:bg-forest-900"
                  >
                    Browse events
                    <ArrowRight
                      size={15}
                      className="text-ochre-400"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="#leaderboard"
                    className="btn border-forest-base bg-sand-card px-5 py-3 text-sm text-forest-dark shadow-tactile-sm hover:bg-sand-100"
                  >
                    <Trophy size={15} className="text-ochre-600" aria-hidden="true" />
                    View standings
                  </Link>
                </div>
              </div>

              <div className="relative min-h-[300px] border-t-2 border-forest-base lg:border-l-2 lg:border-t-0">
                <Image
                  src="/images/namdapha-moments-celebration.jpg"
                  alt="Namdapha students celebrating together at a campus festival"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded border border-forest-dark bg-ochre-400/95 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-forest-dark stamp-l">
                  PARADOX • HOUSE POINTS LIVE
                </span>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal eager delay={80}>
          <dl className="mb-14 grid grid-cols-3 gap-3 rounded-2xl border-2 border-forest-base/20 bg-sand-100 p-4 sm:p-5">
            {ARENA_STATS.map((stat) => (
              <div key={stat.label}>
                <dd className="font-mono text-2xl font-extrabold text-forest-dark sm:text-3xl">
                  {stat.value}
                </dd>
                <dt className="mt-0.5 font-mono text-[10px] text-gray-600 sm:text-[11px]">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>

        <div id="events" className="mb-16 scroll-mt-32">
          <Reveal>
            <ArenaEvents />
          </Reveal>
        </div>

        <Reveal>
          <section
            aria-labelledby="domains-title"
            className="mb-16 rounded-3xl border-2 border-forest-base bg-white p-6 shadow-tactile sm:p-8"
          >
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="mb-1 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-forest-800">
                  <Sparkles size={15} aria-hidden="true" />
                  Pick your team
                </p>
                <h2
                  id="domains-title"
                  className="text-2xl font-bold text-forest-dark sm:text-3xl"
                >
                  The eleven activity domains
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-gray-600">
                  Every domain is student-led and open to beginners. Most run a
                  weekly session and a flagship event each term.
                </p>
              </div>
              <Link
                href="/the-legacy#council"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-forest-700 underline decoration-dotted underline-offset-4 hover:text-forest-dark"
              >
                Meet the activity leads
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>

            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {DOMAINS.map((domain, index) => (
                <li
                  key={domain.name}
                  className="group flex items-start gap-3 rounded-xl border border-gray-200 bg-sand-50 p-3 transition-colors hover:border-forest-300 hover:bg-forest-50"
                >
                  <span className="mt-0.5 font-mono text-[10px] font-bold text-forest-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-xs font-bold text-forest-dark">
                      {domain.name}
                    </span>
                    <span className="mt-0.5 block font-mono text-[10px] text-gray-500">
                      {domain.focus}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <div id="leaderboard" className="mb-16 scroll-mt-32">
          <Reveal>
            <Leaderboard />
          </Reveal>
        </div>

        <Reveal>
          <section
            aria-labelledby="arena-cta-title"
            className="rounded-3xl border-2 border-forest-dark bg-ochre-400 p-8 text-forest-dark shadow-tactile sm:p-10"
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2
                  id="arena-cta-title"
                  className="text-2xl font-extrabold sm:text-3xl"
                >
                  Got an idea for the next house event?
                </h2>
                <p className="mt-2 text-sm leading-relaxed sm:text-base">
                  Pitch it to your domain lead or the activity coordinator. We
                  book the room, promote it, and count the points.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn border-forest-dark bg-forest-base px-5 py-3 text-sm text-sand-50 shadow-tactile hover:bg-forest-900"
                >
                  Pitch an event
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <Link
                  href="/the-hub"
                  className="btn border-forest-dark bg-sand-card px-5 py-3 text-sm text-forest-dark shadow-tactile-sm hover:bg-sand-100"
                >
                  Open the hub
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
