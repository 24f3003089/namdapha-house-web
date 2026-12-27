import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Landmark,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { COUNCIL, HOUSE, REGIONS, WHATSAPP_URL } from "@/content/site";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { CouncilTabs } from "@/components/house/CouncilTabs";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "The Legacy",
  description:
    "The Namdapha House legacy: elected councils from 2024 to 2026, regional chapters across ten cities, and the milestones that shaped the house.",
};

const TIMELINE = [
  {
    year: "2021",
    title: "A name, a crest, a constitution",
    body: "Namdapha is chartered as one of the twelve IITM BS houses, taking its name from the rainforest in Changlang, Arunachal Pradesh.",
  },
  {
    year: "2022",
    title: "First Paradox contingent",
    body: "The house sends its first contingent to the IIT Madras campus festival and comes home with a cricket quarter-final and a lot of new phone numbers.",
  },
  {
    year: "2024",
    title: "Regional chapters take root",
    body: "City-level chapters begin meeting around exam centres, turning an online degree into a calendar of chai meetups and trail days.",
  },
  {
    year: "2026",
    title: "The current council",
    body: "Six elected students run governance, WebOps, sports, culturals and the eleven activity communities — with ten regional leads in the loop.",
  },
] as const;

const councilCount = Object.keys(COUNCIL).length;

export default function TheLegacyPage() {
  return (
    <div className="texture-grid pb-24 pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb current="The Legacy" />

        <Reveal eager>
          <section
            aria-labelledby="legacy-title"
            className="mb-12 overflow-hidden rounded-3xl border-2 border-forest-base bg-sand-card shadow-tactile"
          >
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="p-8 sm:p-12">
                <p className="inline-block rounded-full border border-amber-300 bg-amber-100 px-3 py-1 font-mono text-xs font-semibold text-amber-900">
                  Division 2.3 • Council, archives &amp; regions
                </p>
                <h1
                  id="legacy-title"
                  className="mt-4 text-4xl font-extrabold leading-tight text-forest-dark sm:text-5xl"
                >
                  A house with a memory
                </h1>
                <p className="mt-3 text-base leading-relaxed text-gray-700 sm:text-lg">
                  Every term hands the house to a new council, and every council
                  leaves something behind — a budget line, a tournament, a
                  chapter that keeps meeting after the semester ends. This is the
                  long view.
                </p>

                <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-forest-base/25 bg-sand-100 px-2.5 py-1 text-forest-800">
                    <CalendarDays size={12} aria-hidden="true" />
                    Est. {HOUSE.founded}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-forest-base/25 bg-sand-100 px-2.5 py-1 text-forest-800">
                    <Landmark size={12} aria-hidden="true" />
                    {councilCount} councils archived
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-forest-base/25 bg-sand-100 px-2.5 py-1 text-forest-800">
                    <MapPin size={12} aria-hidden="true" />
                    {REGIONS.length} city chapters
                  </span>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="#council"
                    className="btn border-forest-dark bg-forest-base px-5 py-3 text-sm text-sand-50 shadow-tactile hover:bg-forest-900"
                  >
                    Meet the council
                    <ArrowRight
                      size={15}
                      className="text-ochre-400"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="#regions"
                    className="btn border-forest-base bg-sand-card px-5 py-3 text-sm text-forest-dark shadow-tactile-sm hover:bg-sand-100"
                  >
                    <Users size={15} className="text-ochre-600" aria-hidden="true" />
                    Find your chapter
                  </Link>
                </div>
              </div>

              <div className="relative min-h-[300px] border-t-2 border-forest-base lg:border-l-2 lg:border-t-0">
                <Image
                  src="/images/namdapha-house.jpg"
                  alt="Mist rolling over the forested hills of the Namdapha valley"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded border border-forest-dark bg-ochre-400/95 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-forest-dark stamp-l">
                  ARCHIVE • 2021—2026
                </span>
              </div>
            </div>
          </section>
        </Reveal>

        <section aria-labelledby="timeline-title" className="mb-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="mb-1 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-forest-800">
                <Sparkles size={15} aria-hidden="true" />
                House milestones
              </p>
              <h2
                id="timeline-title"
                className="text-2xl font-bold text-forest-dark sm:text-3xl"
              >
                How the house grew up
              </h2>
            </div>
            <p className="font-mono text-[11px] text-gray-500">
              A short, honest timeline
            </p>
          </div>

          <ol className="relative grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-5">
            {TIMELINE.map((item, index) => {
              const isLast = index === TIMELINE.length - 1;
              return (
                <li key={item.year} className="relative pl-14 lg:pl-0">
                  {!isLast ? (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-6 left-5 top-10 w-0.5 bg-forest-base/15 lg:hidden"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute left-10 top-5 hidden h-0.5 w-full bg-forest-base/15 lg:block"
                      />
                    </>
                  ) : null}

                  <span className="absolute left-0 top-0 z-10 grid h-10 w-10 place-items-center rounded-full border-2 border-forest-dark bg-ochre-400 font-mono text-[10px] font-extrabold text-forest-dark shadow-tactile-sm lg:relative lg:left-auto lg:top-auto">
                    {item.year}
                  </span>

                  <Reveal delay={index * 70}>
                    <article className="rounded-2xl border-2 border-forest-base bg-white p-5 shadow-tactile-sm lg:mt-5">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-forest-700">
                        Milestone {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 text-base font-bold leading-snug text-forest-dark">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-gray-600">
                        {item.body}
                      </p>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </section>

        <section
          id="council"
          aria-label="Council and leadership"
          className="mb-16 scroll-mt-32"
        >
          <Reveal>
            <CouncilTabs />
          </Reveal>
        </section>

        <Reveal>
          <section
            id="regions"
            aria-labelledby="regions-title"
            className="mb-12 scroll-mt-32 rounded-3xl border-2 border-forest-base bg-white p-8 shadow-tactile"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2
                  id="regions-title"
                  className="text-2xl font-bold text-forest-dark"
                >
                  Regional chapter coordinators
                </h2>
                <p className="mt-0.5 font-mono text-xs text-gray-600">
                  Connect with your local coordinator for exam-centre meetups
                </p>
              </div>
              <span className="rounded-full bg-forest-100 px-3 py-1 font-mono text-xs font-bold text-forest-800">
                {REGIONS.length} active zones
              </span>
            </div>

            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {REGIONS.map((region) => (
                <li
                  key={region.zone}
                  className="rounded-2xl border border-gray-200 bg-sand-50 p-3.5"
                >
                  <span className="block text-xs font-bold text-forest-dark">
                    {region.zone}
                  </span>
                  <span className="mt-1 block font-mono text-[11px] text-gray-600">
                    Lead: {region.lead}
                  </span>
                  <span className="mt-2 inline-block rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] text-emerald-700">
                    {region.members} members
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section
            aria-labelledby="legacy-cta-title"
            className="rounded-3xl border-2 border-forest-dark bg-forest-base p-8 text-sand-50 shadow-tactile sm:p-10"
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-ochre-400">
                  The next chapter
                </p>
                <h2
                  id="legacy-cta-title"
                  className="mt-2 text-2xl font-extrabold text-white sm:text-3xl"
                >
                  Legacy is what you leave behind in the group chat.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-sand-300 sm:text-base">
                  Volunteer for a chapter, host a study pod, or run for council
                  next term. The archive has room for your name.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn border-ochre-600 bg-ochre-400 px-5 py-3 text-sm text-forest-dark shadow-tactile-amber hover:bg-ochre-500"
                >
                  Join the community
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <Link
                  href="/the-arena"
                  className="btn border-forest-700 bg-forest-900 px-5 py-3 text-sm text-sand-50 shadow-tactile hover:bg-forest-950"
                >
                  See the arena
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
