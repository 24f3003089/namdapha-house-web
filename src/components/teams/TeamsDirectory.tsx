"use client";

import { useMemo, useState } from "react";
import {
  CalendarDays,
  Code2,
  Cpu,
  Feather,
  Gamepad2,
  Mail,
  Mic,
  Palette,
  Search,
  Trophy,
} from "lucide-react";

function LinkedInIcon({ size = 13 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}
import { ARENA_EVENTS, DOMAINS, LEADERBOARD } from "@/content/site";
import { useCollection } from "@/lib/data/hooks";
import type { ArenaEvent, Domain } from "@/lib/types";
import { RsvpButton } from "@/components/site/RsvpButton";
import { Reveal } from "@/components/ui/Reveal";

type TeamCard = {
  id: string;
  name: string;
  category: "Tech" | "Creative" | "Esports" | "Sports";
  focus: string;
  lead: string;
  email: string;
};

function classifyDomain(name: string): TeamCard["category"] {
  if (/geek|electro|webops/i.test(name)) return "Tech";
  if (/battleground|valorant|clanforge/i.test(name)) return "Esports";
  if (/knights|trivia/i.test(name)) return "Sports";
  return "Creative";
}

function getIcon(category: TeamCard["category"], name: string) {
  if (/electro/i.test(name)) return Cpu;
  if (/podium/i.test(name)) return Mic;
  if (/kavya/i.test(name)) return Feather;
  if (/pulse/i.test(name)) return Palette;
  if (category === "Tech") return Code2;
  if (category === "Esports") return Gamepad2;
  if (category === "Sports") return Trophy;
  return Palette;
}

const FILTERS = ["All", "Tech", "Creative", "Esports", "Sports"] as const;

export function TeamsDirectory() {
  const { rows: domainRows } = useCollection<Domain>("domains");
  const { rows: eventRows } = useCollection<ArenaEvent>("events");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [search, setSearch] = useState("");

  const teams: TeamCard[] = useMemo(() => {
    if (domainRows.length) {
      return domainRows
        .filter((d) => d.active)
        .sort((a, b) => a.order - b.order)
        .map((d) => ({
          id: d.id,
          name: d.name,
          category: classifyDomain(d.name),
          focus: d.focus,
          lead: d.lead || "Domain Lead",
          email: `${d.name.toLowerCase().replace(/[^a-z0-9]/g, "")}@namdapha.iitmbs.org`,
        }));
    }

    return DOMAINS.map((d, i) => ({
      id: `dom-${i}`,
      name: d.name,
      category: classifyDomain(d.name),
      focus: d.focus,
      lead: "Council Appointed",
      email: `${d.name.toLowerCase().replace(/[^a-z0-9]/g, "")}@namdapha.iitmbs.org`,
    }));
  }, [domainRows]);

  const filteredTeams = useMemo(() => {
    const q = search.trim().toLowerCase();
    return teams.filter((t) => {
      if (filter !== "All" && t.category !== filter) return false;
      if (q && !`${t.name} ${t.focus} ${t.lead}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [teams, filter, search]);

  const events = useMemo(() => {
    if (eventRows.length) {
      return eventRows.filter((e) => e.status === "upcoming" || e.status === "live");
    }
    return ARENA_EVENTS.map((e, i) => ({
      id: `evt-${i}`,
      title: e.title,
      host: e.host,
      domain: e.host,
      category: e.category,
      startsAt: e.date,
      location: "Online",
      blurb: e.blurb,
      status: "upcoming" as const,
      seats: 120,
      taken: 64,
      registrationUrl: "",
      createdAt: "",
    }));
  }, [eventRows]);

  return (
    <div className="space-y-20">
      {/* Filter & Search Bar */}
      <div>
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-oxblood/60 pb-6 md:flex-row md:items-center">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter teams by category">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(cat)}
                  className={`rounded-full border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] transition-all ${
                    active
                      ? "border-saffron bg-gradient-to-r from-ember to-saffron text-charcoal shadow-[0_8px_20px_-6px_rgba(255,105,41,0.5)]"
                      : "border-oxblood bg-charcoal-soft text-ivory/75 hover:border-saffron/55 hover:text-ivory"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              size={15}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory/45"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter teams or focus..."
              aria-label="Filter teams"
              className="w-full rounded-full border border-oxblood bg-charcoal-soft py-2.5 pl-10 pr-4 text-sm text-ivory placeholder:text-ivory/40 focus:border-saffron focus:outline-none"
            />
          </div>
        </div>

        {/* Expedition Roster Team Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTeams.map((team, idx) => {
            const Icon = getIcon(team.category, team.name);
            return (
              <Reveal key={team.id} delay={idx * 45}>
                <article className="glass-charcoal glass-charcoal-interactive group flex h-full flex-col justify-between rounded-3xl p-6">
                  <div>
                    <div className="mb-5 flex items-center justify-between gap-2">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl border border-saffron/30 bg-oxblood/35 text-saffron transition-transform duration-300 group-hover:scale-105 group-hover:border-ember">
                        <Icon size={21} aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-oxblood bg-charcoal/80 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-saffron-soft">
                        {team.category}
                      </span>
                    </div>

                    <h2 className="font-display text-xl font-bold tracking-wide text-ivory transition-colors group-hover:text-saffron">
                      {team.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/70">
                      {team.focus}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-oxblood/45 pt-4">
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ivory/45">
                        Lead
                      </p>
                      <p className="font-mono text-xs font-semibold text-ivory/85">
                        {team.lead}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href="https://www.linkedin.com/company/namdapha-iitm/"
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${team.name} LinkedIn`}
                        className="grid h-8 w-8 place-items-center rounded-lg border border-oxblood/70 bg-charcoal-soft text-ivory/70 hover:border-saffron hover:text-saffron"
                      >
                        <LinkedInIcon size={13} />
                      </a>
                      <a
                        href={`mailto:${team.email}`}
                        aria-label={`Email ${team.name}`}
                        className="grid h-8 w-8 place-items-center rounded-lg border border-oxblood/70 bg-charcoal-soft text-ivory/70 hover:border-saffron hover:text-saffron"
                      >
                        <Mail size={13} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Upcoming Arena Events */}
      <section id="events" aria-labelledby="teams-events-title" className="scroll-mt-24">
        <div className="mb-8">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">
            <span className="h-px w-8 bg-ember" aria-hidden="true" />
            Live Schedule
          </p>
          <h2
            id="teams-events-title"
            className="mt-2 font-display text-3xl font-bold tracking-wide text-ivory"
          >
            Upcoming House Events
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {events.map((event) => (
            <article
              key={event.id}
              className="glass-charcoal glass-charcoal-interactive flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-ember/20 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-saffron">
                    {event.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-ivory/55">
                    <CalendarDays size={12} aria-hidden="true" />
                    {event.startsAt}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-ivory">
                  {event.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-saffron-soft/80">
                  {event.host}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-ivory/70">
                  {event.blurb}
                </p>
              </div>
              <div className="mt-5">
                <RsvpButton event={event.title} date={event.startsAt} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Standings / Leaderboard */}
      <section id="leaderboard" aria-labelledby="teams-board-title" className="scroll-mt-24">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">
              <span className="h-px w-8 bg-ember" aria-hidden="true" />
              Season Standings
            </p>
            <h2
              id="teams-board-title"
              className="mt-2 font-display text-3xl font-bold tracking-wide text-ivory"
            >
              Top Explorers Leaderboard
            </h2>
          </div>
          <p className="font-mono text-[11px] text-ivory/50">
            Verified house activity points
          </p>
        </div>

        <div className="glass-charcoal overflow-x-auto rounded-3xl">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-oxblood/60 font-mono text-[10.5px] uppercase tracking-[0.16em] text-saffron-soft">
                <th className="px-6 py-4">Rank</th>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Domain</th>
                <th className="px-6 py-4 text-right">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-oxblood/35">
              {LEADERBOARD.map((row) => (
                <tr
                  key={row.roll}
                  className="transition-colors hover:bg-oxblood/20"
                >
                  <td className="px-6 py-4 font-display text-base font-bold text-saffron">
                    {row.rank}
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-ivory">{row.name}</p>
                    <p className="font-mono text-[10.5px] text-ivory/45">
                      {row.roll}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="rounded-full border border-oxblood bg-charcoal-soft px-3 py-1 font-mono text-[10.5px] text-ivory/80">
                      {row.domain}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-mono text-sm font-bold text-ember">
                    {row.points} pts
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
