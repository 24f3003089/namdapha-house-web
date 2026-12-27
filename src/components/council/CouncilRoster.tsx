"use client";

import { useMemo, useState } from "react";
import { BadgeCheck, Mail, MapPin } from "lucide-react";

function LinkedInIcon({ size = 14 }: { size?: number }) {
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
import { COUNCIL, REGIONS } from "@/content/site";
import { useCollection } from "@/lib/data/hooks";
import { initials } from "@/lib/format";
import type { CouncilMember, CouncilYear } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";

type RosterMember = {
  id: string;
  name: string;
  initials: string;
  role: string;
  tag: string;
  roll: string;
  quote: string;
  photoUrl?: string;
  email: string;
  linkedin: string;
};

const FALLBACK_YEARS: CouncilYear[] = [
  { id: "2026", label: "2026–27 Term", year: 2026, current: true, note: "Current elected council", order: 1 },
  { id: "2025", label: "2025–26 Archive", year: 2025, current: false, note: "Past leadership", order: 2 },
  { id: "2024", label: "Founders '24", year: 2024, current: false, note: "Inaugural team", order: 3 },
];

export function CouncilRoster() {
  const { rows: yearRows } = useCollection<CouncilYear>("councilYears");
  const { rows: memberRows } = useCollection<CouncilMember>("councilMembers");
  const [selectedYear, setSelectedYear] = useState<string | null>(null);
  const [activeTag, setActiveTag] = useState("All");

  const years = useMemo(() => {
    if (!yearRows.length) return FALLBACK_YEARS;
    return [...yearRows].sort((a, b) => b.year - a.year);
  }, [yearRows]);

  const currentYear = selectedYear ?? years[0]?.id ?? "2026";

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
        email: `${m.roll}@ds.study.iitm.ac.in`,
        linkedin: "https://www.linkedin.com/company/namdapha-iitm/",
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
        email: `${m.roll || "council"}@ds.study.iitm.ac.in`,
        linkedin: "https://www.linkedin.com/company/namdapha-iitm/",
      }));
  }, [memberRows, currentYear]);

  const tags = useMemo(() => {
    const list = Array.from(new Set(members.map((m) => m.tag)));
    return ["All", ...list];
  }, [members]);

  const filtered =
    activeTag === "All"
      ? members
      : members.filter((m) => m.tag === activeTag);

  return (
    <div className="space-y-16">
      {/* Term + Filter Controls */}
      <div className="flex flex-col justify-between gap-5 border-b border-oxblood/60 pb-6 md:flex-row md:items-end">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Council term">
          {years.map((yr) => {
            const active = yr.id === currentYear;
            return (
              <button
                key={yr.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedYear(yr.id);
                  setActiveTag("All");
                }}
                className={`rounded-full border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] transition-all ${
                  active
                    ? "border-saffron bg-gradient-to-r from-ember to-saffron text-charcoal shadow-[0_8px_20px_-6px_rgba(255,105,41,0.55)]"
                    : "border-oxblood bg-charcoal-soft text-ivory/75 hover:border-saffron/55 hover:text-ivory"
                }`}
              >
                {yr.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by role category">
          {tags.map((t) => {
            const active = t === activeTag;
            return (
              <button
                key={t}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveTag(t)}
                className={`rounded-full border px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? "border-saffron/60 bg-oxblood/50 text-saffron"
                    : "border-oxblood/40 bg-charcoal/60 text-ivory/60 hover:border-oxblood hover:text-ivory"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* Expedition Roster Member Grid */}
      {filtered.length ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((member, idx) => (
            <Reveal key={member.id} delay={idx * 60}>
              <article className="glass-charcoal glass-charcoal-interactive group flex h-full flex-col justify-between rounded-3xl p-6">
                <div>
                  {/* Top Meta Row */}
                  <div className="mb-5 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-saffron/35 bg-oxblood/40 px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-saffron-soft">
                      {member.tag}
                    </span>
                    <span className="font-mono text-[11px] text-ivory/50">
                      {member.roll}
                    </span>
                  </div>

                  {/* Crisp Portrait / Monogram Framing */}
                  <div className="flex items-center gap-4">
                    <div className="relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl border border-saffron/35 bg-gradient-to-br from-[#3d1712] via-[#281410] to-[#180f0d] shadow-[inset_0_1px_0_rgba(255,181,55,0.2)] transition-transform duration-300 group-hover:scale-105 group-hover:border-ember">
                      {member.photoUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={member.photoUrl}
                          alt={member.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="font-display text-lg font-bold tracking-wider text-saffron">
                          {member.initials}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-lg font-bold tracking-wide text-ivory transition-colors group-hover:text-saffron">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-[11.5px] font-medium text-ember">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  {/* Quote */}
                  <p className="mt-5 font-serif text-base italic leading-relaxed text-ivory/75">
                    &ldquo;{member.quote}&rdquo;
                  </p>
                </div>

                {/* Bottom Quick Actions */}
                <div className="mt-6 flex items-center justify-between border-t border-oxblood/50 pt-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-ivory/55">
                    <BadgeCheck size={13} className="text-saffron" aria-hidden="true" />
                    Verified Officer
                  </span>

                  <div className="flex items-center gap-2">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${member.name} on LinkedIn`}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-oxblood/70 bg-charcoal-soft text-ivory/70 transition-colors hover:border-saffron hover:bg-oxblood/45 hover:text-saffron"
                    >
                      <LinkedInIcon size={14} />
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      aria-label={`Email ${member.name}`}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-oxblood/70 bg-charcoal-soft text-ivory/70 transition-colors hover:border-saffron hover:bg-oxblood/45 hover:text-saffron"
                    >
                      <Mail size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-dashed border-oxblood bg-charcoal-soft p-10 text-center font-mono text-xs text-ivory/60">
          No council records found for this filter yet.
        </p>
      )}

      {/* Regional Chapter Leads */}
      <section aria-labelledby="regional-chapters-title" className="pt-4">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">
              <span className="h-px w-8 bg-ember" aria-hidden="true" />
              Outposts Across India
            </p>
            <h2
              id="regional-chapters-title"
              className="mt-2 font-display text-2xl font-bold tracking-wide text-ivory sm:text-3xl"
            >
              Regional Chapter Coordinators
            </h2>
          </div>
          <span className="rounded-full border border-oxblood bg-charcoal-soft px-3.5 py-1 font-mono text-[11px] text-saffron-soft">
            {REGIONS.length} Active Zones
          </span>
        </div>

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {REGIONS.map((region) => (
            <li
              key={region.zone}
              className="glass-charcoal glass-charcoal-interactive rounded-2xl p-4"
            >
              <div className="flex items-center gap-1.5 text-saffron">
                <MapPin size={13} aria-hidden="true" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider">
                  Chapter
                </span>
              </div>
              <p className="mt-2 text-sm font-bold text-ivory">{region.zone}</p>
              <p className="mt-0.5 font-mono text-[11px] text-ivory/55">
                Lead: {region.lead}
              </p>
              <span className="mt-2.5 inline-block rounded-full bg-oxblood/45 px-2.5 py-0.5 font-mono text-[10px] text-saffron-soft">
                {region.members} members
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
