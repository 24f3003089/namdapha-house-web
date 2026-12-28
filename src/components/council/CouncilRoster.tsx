"use client";

import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import { BadgeCheck, Mail, MapPin } from "lucide-react";
import { COUNCIL, REGIONS } from "@/content/site";
import { useCollection } from "@/lib/data/hooks";
import { initials, maskRoll } from "@/lib/format";
import type { CouncilMember, CouncilYear } from "@/lib/types";

type RosterMember = {
  id: string;
  name: string;
  initials: string;
  role: string;
  tag: string;
  roll: string;
  quote: string;
  photoUrl?: string;
  linkedinUrl?: string;
};

const FALLBACK_YEARS: CouncilYear[] = [
  { id: "2026", label: "2026–27 Term", year: 2026, current: true, note: "Current elected council", order: 1 },
  { id: "2025", label: "2025–26 Archive", year: 2025, current: false, note: "Past leadership", order: 2 },
  { id: "2024", label: "Founders '24", year: 2024, current: false, note: "Founding team", order: 3 },
];

const TIMELINE = [
  {
    year: "2021",
    title: "House chartered",
    body: "Namdapha is established as one of the twelve IITM BS houses, taking its name from the rainforest in Changlang, Arunachal Pradesh.",
  },
  {
    year: "2022",
    title: "First Paradox contingent",
    body: "The house sends its first contingent to the IIT Madras campus festival for cultural, sports, and technical competitions.",
  },
  {
    year: "2024",
    title: "Regional chapters launch",
    body: "City-level chapters begin meeting around exam centres across India for study sessions and community meetups.",
  },
  {
    year: "2026",
    title: "Current council",
    body: "Elected students coordinate governance, WebOps, sports, culturals, and the eleven student-run communities.",
  },
] as const;

export function CouncilRoster() {
  const { rows: yearRows } = useCollection<CouncilYear>("councilYears");
  const { rows: memberRows } = useCollection<CouncilMember>("councilMembers");
  const [selectedYear, setSelectedYear] = useState<string | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const years = useMemo(() => {
    if (!yearRows.length) return FALLBACK_YEARS;
    return [...yearRows].sort((a, b) => b.year - a.year);
  }, [yearRows]);

  const currentYear = selectedYear ?? years[0]?.id ?? "2026";
  const currentYearIndex = Math.max(0, years.findIndex((y) => y.id === currentYear));

  const members: RosterMember[] = useMemo(() => {
    if (!memberRows.length) {
      const staticList = COUNCIL[currentYear as keyof typeof COUNCIL] ?? [];
      return staticList.map((m, i) => ({
        id: `${currentYear}-${m.roll}-${i}`,
        name: m.name,
        initials: m.initials,
        role: m.role,
        tag: m.tag,
        roll: m.roll,
        quote: m.quote,
        linkedinUrl: "",
      }));
    }

    return memberRows
      .filter((m) => m.yearId === currentYear)
      .sort((a, b) => a.order - b.order)
      .map((m) => ({
        id: m.id,
        name: m.name,
        initials: initials(m.name),
        role: m.role,
        tag: m.tag,
        roll: m.roll,
        quote: m.quote,
        photoUrl: m.photoUrl || undefined,
        linkedinUrl: "",
      }));
  }, [memberRows, currentYear]);

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx = idx;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % years.length;
    else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + years.length) % years.length;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = years.length - 1;
    else return;

    event.preventDefault();
    const target = years[nextIdx];
    if (target) {
      setSelectedYear(target.id);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  return (
    <div className="space-y-16">
      {/* Privacy & Consent Notice */}
      <p className="rounded-[12px] border border-border-dark bg-espresso p-4 text-sm leading-relaxed text-muted-dark">
        <strong className="text-ivory">Privacy note:</strong> Sample names and
        records are placeholders pending individual consent. Public roll numbers
        are masked, and personal email addresses are withheld in favour of
        official house contact desks.
      </p>

      {/* Accessible Term Tabs */}
      <div>
        <div
          role="tablist"
          aria-label="Council terms"
          className="mb-8 flex flex-wrap gap-2 border-b border-border-dark pb-4"
        >
          {years.map((yr, idx) => {
            const active = yr.id === currentYear;
            return (
              <button
                key={yr.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`tab-year-${yr.id}`}
                aria-selected={active}
                aria-controls={`panel-year-${yr.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setSelectedYear(yr.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className="chip-hit"
              >
                <span
                  className={`chip-pill ${
                    active
                      ? "border-saffron bg-saffron text-charcoal"
                      : "bg-espresso text-ivory hover:border-saffron"
                  }`}
                >
                  {yr.label}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-year-${currentYear}`}
          aria-labelledby={`tab-year-${years[currentYearIndex]?.id ?? currentYear}`}
          tabIndex={0}
        >
          {members.length ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {members.map((member) => (
                <article
                  key={member.id}
                  className="card-dark card-dark-hover flex flex-col justify-between"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="tag border border-border-dark bg-charcoal text-gold-300">
                        {member.tag}
                      </span>
                      <span className="font-mono text-xs text-muted-dark">
                        {maskRoll(member.roll)}
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full border border-border-control bg-charcoal">
                        {member.photoUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={member.photoUrl}
                            alt={member.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <span className="font-display text-lg font-semibold text-saffron">
                            {member.initials}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <h2 className="truncate font-display text-[22px] font-medium text-ivory">
                          {member.name}
                        </h2>
                        <p className="text-sm font-medium text-gold-300">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 font-display text-[15px] italic leading-relaxed text-muted-dark">
                      &ldquo;{member.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border-dark pt-4 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-muted-dark">
                      <BadgeCheck size={14} className="text-saffron" aria-hidden="true" />
                      Council record
                    </span>

                    <div className="flex items-center gap-2">
                      {member.linkedinUrl ? (
                        <a
                          href={member.linkedinUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="rounded-[4px] border border-border-control px-2.5 py-1 font-semibold text-ivory hover:border-saffron hover:text-saffron"
                        >
                          LinkedIn
                        </a>
                      ) : (
                        <span
                          className="tag border border-border-dark bg-charcoal text-muted-dark"
                          title="Individual LinkedIn profile coming soon"
                        >
                          LinkedIn: Coming soon
                        </span>
                      )}
                      <a
                        href="mailto:secretary@namdapha.iitmbs.org"
                        aria-label={`Contact house desk regarding ${member.name}`}
                        className="grid h-8 w-8 place-items-center rounded-[8px] border border-border-control text-ivory hover:border-saffron hover:text-saffron"
                      >
                        <Mail size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="card-dark text-center text-sm text-muted-dark">
              This term archive is being compiled.
            </p>
          )}
        </div>
      </div>

      {/* Merged House Timeline (from /the-legacy) */}
      <section aria-labelledby="council-timeline-title">
        <h2
          id="council-timeline-title"
          className="mb-6 font-display text-[clamp(1.875rem,3.2vw,2.5rem)] font-medium text-ivory"
        >
          House timeline
        </h2>
        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TIMELINE.map((item) => (
            <li key={item.year} className="card-dark">
              <span className="tag bg-saffron text-charcoal">{item.year}</span>
              <h3 className="mt-3 font-display text-[20px] font-medium text-ivory">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-dark">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Regional Chapter Coordinators (from /the-legacy) */}
      <section id="regions" aria-labelledby="regions-title">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2
            id="regions-title"
            className="font-display text-[clamp(1.875rem,3.2vw,2.5rem)] font-medium text-ivory"
          >
            Regional chapters
          </h2>
          <span className="tag border border-border-dark bg-espresso text-gold-300">
            {REGIONS.length} active zones
          </span>
        </div>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {REGIONS.map((region) => (
            <li key={region.zone} className="card-dark">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-saffron">
                <MapPin size={13} aria-hidden="true" />
                Chapter
              </p>
              <p className="mt-2 text-[17px] font-semibold text-ivory">
                {region.zone}
              </p>
              <p className="mt-1 text-sm text-muted-dark">
                Lead: {region.lead}
              </p>
              <p className="mt-2 font-mono text-xs text-gold-300">
                {region.members} members
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
