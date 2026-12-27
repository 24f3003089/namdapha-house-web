"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Flame, Users } from "lucide-react";
import { ARENA_EVENTS, type ArenaEvent as StaticEvent } from "@/content/site";
import { RsvpButton } from "@/components/site/RsvpButton";
import { useCollection } from "@/lib/data/hooks";
import type { ArenaEvent } from "@/lib/types";

const CATEGORIES = ["All", "Esports", "Creative", "Tech", "Sports"] as const;
type Category = (typeof CATEGORIES)[number];

const CATEGORY_TONE: Record<StaticEvent["category"], string> = {
  Esports: "border-blue-300 bg-blue-100 text-blue-900",
  Creative: "border-amber-300 bg-amber-100 text-amber-900",
  Tech: "border-emerald-300 bg-emerald-100 text-emerald-800",
  Sports: "border-forest-300 bg-forest-100 text-forest-800",
};

function displayDate(value: string): string {
  if (!value) return "Date to be announced";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return `${new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(date)} IST`;
}

export function ArenaEvents() {
  const [category, setCategory] = useState<Category>("All");
  const { rows } = useCollection<ArenaEvent>("events");

  const events = useMemo(() => {
    if (!rows.length) return ARENA_EVENTS;
    return rows
      .filter((event) => event.status === "upcoming" || event.status === "live")
      .sort((a, b) => (a.startsAt ?? "").localeCompare(b.startsAt ?? ""))
      .map((event) => ({
        title: event.title,
        host: event.host,
        date: displayDate(event.startsAt),
        category: event.category,
        blurb: event.blurb,
      }));
  }, [rows]);

  const shown = useMemo(
    () =>
      category === "All"
        ? events
        : events.filter((event) => event.category === category),
    [events, category],
  );

  return (
    <section aria-labelledby="arena-events-title">
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="mb-1 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-forest-800">
            <Flame size={15} aria-hidden="true" />
            On the calendar
          </p>
          <h2
            id="arena-events-title"
            className="text-2xl font-bold text-forest-dark sm:text-3xl"
          >
            Upcoming house events
          </h2>
          <p className="mt-1 max-w-xl text-sm text-gray-600">
            Scrimmages, slams, hackathons and pickup games. Filter by the kind of
            contest you want, then hold a seat.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter events by category"
          className="flex flex-wrap items-center gap-1.5 rounded-2xl border-2 border-forest-base/30 bg-sand-100 p-1.5"
        >
          {CATEGORIES.map((item) => {
            const active = item === category;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={active}
                className={
                  active
                    ? "rounded-xl bg-forest-base px-3 py-1.5 font-mono text-xs font-bold text-sand-50 shadow-sm"
                    : "rounded-xl px-3 py-1.5 font-mono text-xs font-semibold text-gray-600 transition-colors hover:text-forest-dark"
                }
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div aria-live="polite" className="sr-only">
        {shown.length} event{shown.length === 1 ? "" : "s"} shown.
      </div>

      {shown.length ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {shown.map((event) => (
            <article
              key={event.title}
              className="flex h-full flex-col justify-between rounded-3xl border-2 border-forest-base bg-white p-6 shadow-tactile"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${CATEGORY_TONE[event.category]}`}
                  >
                    {event.category}
                  </span>
                  <span className="font-mono text-[10px] text-gray-500">
                    House points
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold leading-snug text-forest-dark">
                  {event.title}
                </h3>
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] font-semibold text-forest-700">
                  <Users size={12} aria-hidden="true" />
                  {event.host}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {event.blurb}
                </p>
              </div>

              <div className="mt-5 border-t border-dashed border-forest-base/20 pt-4">
                <p className="mb-3 flex items-center gap-1.5 font-mono text-[11px] text-gray-600">
                  <CalendarDays size={13} aria-hidden="true" />
                  {event.date}
                </p>
                <RsvpButton
                  event={event.title}
                  date={event.date}
                  label="Hold my seat"
                  className="btn w-full border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm hover:bg-forest-900"
                />
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border-2 border-dashed border-forest-base/30 bg-sand-100 p-6 text-center font-mono text-xs text-gray-600">
          {rows.length
            ? "Nothing scheduled in this category yet. Check the other filters."
            : "The next season is being planned. Check back after the council meeting."}
        </p>
      )}
    </section>
  );
}
