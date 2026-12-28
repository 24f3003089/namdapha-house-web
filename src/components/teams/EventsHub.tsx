"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Clock, Search, UserRound } from "lucide-react";
import { ARENA_EVENTS, DOMAINS, LEADERBOARD } from "@/content/site";
import { useCollection } from "@/lib/data/hooks";
import { maskRoll } from "@/lib/format";
import type { ArenaEvent } from "@/lib/types";
import { RsvpButton } from "@/components/site/RsvpButton";

const CATEGORY_FILTERS = ["All", "Tech", "Creative", "Esports", "Sports"] as const;

export function EventsHub() {
  const { rows: eventRows } = useCollection<ArenaEvent>("events");
  const [category, setCategory] = useState<(typeof CATEGORY_FILTERS)[number]>("All");
  const [teamSearch, setTeamSearch] = useState("");
  const [boardDomain, setBoardDomain] = useState("All");

  const filteredDomains = useMemo(() => {
    const q = teamSearch.trim().toLowerCase();
    return DOMAINS.filter((d) => {
      if (category !== "All" && d.category !== category) return false;
      if (q && !`${d.name} ${d.focus} ${d.lead}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [category, teamSearch]);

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

  const filteredBoard = useMemo(() => {
    if (boardDomain === "All") return LEADERBOARD;
    return LEADERBOARD.filter((row) => row.domain === boardDomain);
  }, [boardDomain]);

  return (
    <div className="space-y-16">
      {/* 1. Upcoming Events */}
      <section id="upcoming" aria-labelledby="upcoming-events-title" className="scroll-mt-24">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="upcoming-events-title"
              className="font-display text-[clamp(1.875rem,3.2vw,2.5rem)] font-medium text-ivory"
            >
              Upcoming events
            </h2>
            <p className="mt-1 text-[16px] text-muted-dark">
              Sample schedule below — live RSVP registration is coming soon.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {events.map((event) => (
            <article key={event.id} className="card-dark flex flex-col justify-between">
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="tag bg-ember text-charcoal">{event.category}</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-dark">
                    <CalendarDays size={13} aria-hidden="true" />
                    {event.startsAt}
                  </span>
                </div>
                <h3 className="font-display text-[22px] font-medium leading-snug text-ivory">
                  {event.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-gold-300">{event.host}</p>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted-dark">
                  {event.blurb}
                </p>
              </div>
              <div className="mt-6">
                <RsvpButton event={event.title} date={event.startsAt} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. All 11 Communities (Lead, Meeting Time & Join Button) */}
      <section id="communities" aria-labelledby="communities-title" className="scroll-mt-24">
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-border-dark pb-6 md:flex-row md:items-end">
          <div>
            <h2
              id="communities-title"
              className="font-display text-[clamp(1.875rem,3.2vw,2.5rem)] font-medium text-ivory"
            >
              Communities &amp; clubs ({DOMAINS.length})
            </h2>
            <p className="mt-1 text-[16px] text-muted-dark">
              Every domain shows its lead, weekly meeting time, and join status.
            </p>
          </div>

          <div className="w-full md:w-72">
            <label htmlFor="team-search" className="field-label-dark">
              Search communities
            </label>
            <div className="relative">
              <Search
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-dark"
              />
              <input
                id="team-search"
                type="search"
                value={teamSearch}
                onChange={(e) => setTeamSearch(e.target.value)}
                placeholder="e.g. Geek Squad, Chess"
                className="field-dark pl-10"
              />
            </div>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter communities by category">
          {CATEGORY_FILTERS.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className="chip-hit"
              >
                <span
                  className={`chip-pill ${
                    active
                      ? "border-saffron bg-saffron text-charcoal"
                      : "bg-espresso text-ivory hover:border-saffron"
                  }`}
                >
                  {cat}
                </span>
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className="mb-4 text-sm text-muted-dark">
          Showing {filteredDomains.length} of {DOMAINS.length} communities
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDomains.map((team) => (
            <article
              key={team.name}
              className="card-dark card-dark-hover flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="tag border border-border-dark bg-charcoal text-gold-300">
                    {team.category}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-[22px] font-medium text-ivory">
                  {team.name}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted-dark">
                  {team.focus}
                </p>

                <dl className="mt-4 space-y-1.5 text-sm text-ivory/90">
                  <div className="flex items-center gap-2">
                    <UserRound size={15} className="text-saffron" aria-hidden="true" />
                    <dt className="sr-only">Lead</dt>
                    <dd>Lead: {team.lead}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={15} className="text-saffron" aria-hidden="true" />
                    <dt className="sr-only">Meeting time</dt>
                    <dd>{team.meetingTime}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 border-t border-border-dark pt-4">
                {team.joinUrl ? (
                  <a
                    href={team.joinUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-primary-dark w-full"
                  >
                    Join {team.name}
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="btn btn-secondary-dark w-full"
                  >
                    Join · Coming soon
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Leaderboard — Filter Lists ALL 11 Teams */}
      <section id="leaderboard" aria-labelledby="leaderboard-title" className="scroll-mt-24">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="leaderboard-title"
              className="font-display text-[clamp(1.875rem,3.2vw,2.5rem)] font-medium text-ivory"
            >
              House leaderboard
            </h2>
            <p className="mt-1 text-sm text-muted-dark">
              Sample standings with masked roll numbers. Filter includes all{" "}
              {DOMAINS.length} communities.
            </p>
          </div>

          <div className="w-full sm:w-64">
            <label htmlFor="leaderboard-team-filter" className="field-label-dark">
              Filter by community
            </label>
            <select
              id="leaderboard-team-filter"
              value={boardDomain}
              onChange={(e) => setBoardDomain(e.target.value)}
              className="field-dark"
            >
              <option value="All">All 11 communities</option>
              {DOMAINS.map((d) => (
                <option key={d.name} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="card-dark overflow-x-auto p-0">
          <table className="w-full min-w-[540px] text-left text-[15px]">
            <thead>
              <tr className="border-b border-border-dark text-sm font-semibold text-gold-300">
                <th className="px-6 py-4">Rank</th>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Community</th>
                <th className="px-6 py-4 text-right">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-dark">
              {filteredBoard.length ? (
                filteredBoard.map((row) => (
                  <tr key={row.roll} className="hover:bg-charcoal/50">
                    <td className="px-6 py-4 font-display text-lg font-medium text-saffron">
                      {row.rank}
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-ivory">{row.name}</p>
                      <p className="font-mono text-xs text-muted-dark">
                        {maskRoll(row.roll)}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="tag border border-border-dark bg-charcoal text-ivory">
                        {row.domain}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-mono font-semibold text-saffron">
                      {row.points} pts
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-10 text-center text-sm text-muted-dark"
                  >
                    No verified entries recorded for <strong>{boardDomain}</strong> yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
