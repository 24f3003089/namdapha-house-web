"use client";

import { useMemo, useState } from "react";
import { Search, Trophy } from "lucide-react";
import { LEADERBOARD } from "@/content/site";
import { useCollection } from "@/lib/data/hooks";
import { buildPublicLeaderboard } from "@/lib/leaderboard";
import type { ActivityRecord, LeaderboardRow } from "@/lib/types";

const ALL = "All domains";

const FALLBACK: LeaderboardRow[] = LEADERBOARD.map((entry, index) => ({
  rank: index + 1,
  roll: entry.roll,
  name: entry.name,
  domain: entry.domain,
  region: "",
  points: entry.points,
  events: 0,
}));

export function Leaderboard() {
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState(ALL);
  const { rows: activities } = useCollection<ActivityRecord>("activities");

  const standings = useMemo(() => {
    const live = buildPublicLeaderboard(activities);
    return live.length ? live : FALLBACK;
  }, [activities]);

  const domainOptions = useMemo(
    () => [ALL, ...Array.from(new Set(standings.map((entry) => entry.domain)))],
    [standings],
  );

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return standings.filter((entry) => {
      const matchesDomain = domain === ALL || entry.domain === domain;
      const matchesQuery =
        !needle ||
        entry.name.toLowerCase().includes(needle) ||
        entry.roll.toLowerCase().includes(needle) ||
        entry.domain.toLowerCase().includes(needle);
      return matchesDomain && matchesQuery;
    });
  }, [standings, query, domain]);

  return (
    <section aria-labelledby="leaderboard-title">
      <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="mb-1 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-forest-800">
            <Trophy size={15} aria-hidden="true" />
            Activity points
          </p>
          <h2
            id="leaderboard-title"
            className="text-2xl font-bold text-forest-dark sm:text-3xl"
          >
            The house leaderboard
          </h2>
          <p className="mt-1 max-w-xl text-sm text-gray-600">
            Points come from verified event participation, domain contributions
            and study-pod hours. Search a name, roll number or domain.
          </p>
        </div>
        <p className="w-fit rounded-lg border border-forest-base/30 bg-sand-100 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-forest-800">
          Verified records only
        </p>
      </div>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor="leaderboard-search" className="sr-only">
            Search the leaderboard
          </label>
          <Search
            size={15}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            id="leaderboard-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, roll or domain"
            autoComplete="off"
            className="field pl-9"
          />
        </div>
        <div className="sm:w-64">
          <label htmlFor="leaderboard-domain" className="sr-only">
            Filter by domain
          </label>
          <select
            id="leaderboard-domain"
            value={domain}
            onChange={(event) => setDomain(event.target.value)}
            className="field"
          >
            {domainOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border-2 border-forest-base bg-white shadow-tactile-sm">
        <div className="hidden grid-cols-[3.5rem_1fr_11rem_5rem] gap-3 border-b-2 border-forest-base bg-sand-100 px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-wider text-gray-600 sm:grid">
          <span>Rank</span>
          <span>Member</span>
          <span>Domain</span>
          <span className="text-right">Points</span>
        </div>

        <div aria-live="polite" className="sr-only">
          {results.length} member{results.length === 1 ? "" : "s"} found.
        </div>

        {results.length ? (
          <ul className="divide-y divide-gray-200">
            {results.map((entry) => (
              <li
                key={entry.roll}
                className="grid grid-cols-[2.5rem_1fr_auto] items-center gap-3 px-4 py-3 transition-colors hover:bg-sand-50 sm:grid-cols-[3.5rem_1fr_11rem_5rem]"
              >
                <span
                  className={`grid h-8 w-8 place-items-center rounded-full border font-mono text-xs font-bold ${
                    entry.rank === 1
                      ? "border-amber-400 bg-amber-100 text-amber-900"
                      : "border-forest-300 bg-forest-100 text-forest-800"
                  }`}
                >
                  {String(entry.rank).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-forest-dark">
                    {entry.name}
                  </p>
                  <p className="font-mono text-[10px] text-gray-500">
                    {entry.roll}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-forest-700 sm:hidden">
                    {entry.domain}
                  </p>
                </div>
                <span className="hidden font-mono text-[11px] text-gray-600 sm:block">
                  {entry.domain}
                </span>
                <span className="text-right font-mono text-sm font-bold text-forest-dark">
                  {entry.points}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="p-8 text-center font-mono text-xs text-gray-600">
            No member matches that search. Try a different name or domain.
          </p>
        )}
      </div>
    </section>
  );
}
