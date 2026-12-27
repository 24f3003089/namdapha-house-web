"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Sparkles } from "lucide-react";
import { ARENA_EVENTS, FEATURED_EVENT } from "@/content/site";
import { useCollection } from "@/lib/data/hooks";
import type { ArenaEvent } from "@/lib/types";
import { RsvpButton } from "@/components/site/RsvpButton";
import { Reveal } from "@/components/ui/Reveal";

type DisplayEvent = {
  id: string;
  title: string;
  host: string;
  date: string;
  category: string;
  blurb: string;
};

const CATEGORY_STYLE: Record<string, string> = {
  Esports: "border-ember/40 bg-ember/15 text-saffron-soft",
  Creative: "border-saffron/40 bg-saffron/15 text-saffron",
  Tech: "border-oxblood-bright bg-oxblood/45 text-ivory",
  Sports: "border-saffron/35 bg-charcoal-elevated text-saffron-soft",
};

export function HighlightsSection() {
  const { rows } = useCollection<ArenaEvent>("events");

  const events: DisplayEvent[] = rows.length
    ? rows
        .filter((e) => e.status === "upcoming" || e.status === "live")
        .slice(0, 3)
        .map((e) => ({
          id: e.id,
          title: e.title,
          host: e.host || e.domain,
          date: e.startsAt || "TBA",
          category: e.category,
          blurb: e.blurb,
        }))
    : ARENA_EVENTS.map((e, i) => ({
        id: `fallback-${i}`,
        title: e.title,
        host: e.host,
        date: e.date,
        category: e.category,
        blurb: e.blurb,
      }));

  const filled = Math.round((FEATURED_EVENT.taken / FEATURED_EVENT.seats) * 100);

  return (
    <section
      aria-labelledby="highlights-title"
      className="texture-dark-topo border-b border-oxblood/50 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">
              <span className="h-px w-8 bg-ember" aria-hidden="true" />
              02 · Highlights &amp; Events
            </p>
            <h2
              id="highlights-title"
              className="mt-2 font-display text-3xl font-bold tracking-wide text-ivory sm:text-4xl"
            >
              On the expedition calendar
            </h2>
          </div>
          <Link
            href="/teams#events"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-saffron transition-colors hover:text-saffron-soft"
          >
            All events &amp; arena
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        {/* Flagship Spotlight Card */}
        <Reveal>
          <div className="glass-charcoal relative mb-8 overflow-hidden rounded-3xl p-7 sm:p-9">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-ember/15 blur-[90px]"
            />
            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-ember to-saffron px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-charcoal">
                    <Sparkles size={11} aria-hidden="true" />
                    Flagship Event
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ivory/70">
                    <CalendarDays size={13} className="text-saffron" aria-hidden="true" />
                    {FEATURED_EVENT.date}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold tracking-wide text-ivory sm:text-3xl">
                  {FEATURED_EVENT.title}
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-ivory/75 sm:text-base">
                  {FEATURED_EVENT.blurb}
                </p>

                <div className="max-w-md pt-1">
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-ivory/65">
                    <span>{FEATURED_EVENT.host}</span>
                    <span className="text-saffron-soft">
                      {FEATURED_EVENT.taken} / {FEATURED_EVENT.seats} seats filled
                    </span>
                  </div>
                  <div
                    className="h-2 overflow-hidden rounded-full bg-charcoal-elevated ring-1 ring-oxblood/70"
                    role="progressbar"
                    aria-valuenow={filled}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Event seat capacity"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-ember to-saffron"
                      style={{ width: `${filled}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
                <RsvpButton event={FEATURED_EVENT.title} date={FEATURED_EVENT.date} />
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-ivory/50">
                  <MapPin size={12} aria-hidden="true" />
                  Online · Verified house points
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Interactive Event Cards Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {events.map((event, idx) => (
            <Reveal key={event.id} delay={idx * 70}>
              <article className="glass-charcoal glass-charcoal-interactive flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] ${
                        CATEGORY_STYLE[event.category] ?? CATEGORY_STYLE.Tech
                      }`}
                    >
                      {event.category}
                    </span>
                    <span className="font-mono text-[10.5px] text-ivory/55">
                      {event.host}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold leading-snug tracking-wide text-ivory">
                    {event.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory/70">
                    {event.blurb}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-oxblood/45 pt-4 font-mono text-[11px]">
                  <span className="text-saffron-soft/90">{event.date}</span>
                  <Link
                    href="/teams#events"
                    className="inline-flex items-center gap-1 font-semibold text-ivory/80 transition-colors hover:text-saffron"
                  >
                    Details
                    <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
