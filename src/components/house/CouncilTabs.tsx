"use client";

import { useMemo, useState } from "react";
import { BadgeCheck } from "lucide-react";
import { COUNCIL, type CouncilMember as StaticMember } from "@/content/site";
import { useCollection } from "@/lib/data/hooks";
import { initials } from "@/lib/format";
import type { CouncilMember, CouncilYear } from "@/lib/types";

type ViewMember = {
  key: string;
  name: string;
  initials: string;
  role: string;
  tag: string;
  roll: string;
  quote: string;
  accent: StaticMember["accent"];
};

const STATIC_YEARS: CouncilYear[] = [
  { id: "2026", label: "2026–27 (current)", year: 2026, current: true, note: "", order: 1 },
  { id: "2025", label: "2025–26 archive", year: 2025, current: false, note: "", order: 2 },
  { id: "2024", label: "Founders '24", year: 2024, current: false, note: "", order: 3 },
];

const ACCENT: Record<StaticMember["accent"], string> = {
  forest: "bg-forest-100 text-forest-base border-forest-300",
  amber: "bg-amber-100 text-amber-800 border-amber-300",
  emerald: "bg-emerald-100 text-emerald-800 border-emerald-300",
};

function toView(member: CouncilMember): ViewMember {
  return {
    key: member.id,
    name: member.name,
    initials: initials(member.name),
    role: member.role,
    tag: member.tag,
    roll: member.roll,
    quote: member.quote,
    accent: member.accent,
  };
}

export function CouncilTabs() {
  const { rows: yearRows } = useCollection<CouncilYear>("councilYears");
  const { rows: memberRows } = useCollection<CouncilMember>("councilMembers");
  const [selected, setSelected] = useState<string | null>(null);

  const years = useMemo(() => {
    if (!yearRows.length) return STATIC_YEARS;
    return [...yearRows].sort((a, b) => b.year - a.year);
  }, [yearRows]);

  const activeYear = selected ?? years[0]?.id ?? "2026";

  const members: ViewMember[] = useMemo(() => {
    if (!memberRows.length) {
      const fallback = COUNCIL[activeYear as keyof typeof COUNCIL] ?? [];
      return fallback.map((member, index) => ({
        key: `${activeYear}-${member.name}-${index}`,
        name: member.name,
        initials: member.initials,
        role: member.role,
        tag: member.tag,
        roll: member.roll,
        quote: member.quote,
        accent: member.accent,
      }));
    }
    return memberRows
      .filter((member) => member.yearId === activeYear)
      .sort((a, b) => a.order - b.order)
      .map(toView);
  }, [memberRows, activeYear]);

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="inline-block rounded-full border border-amber-300 bg-amber-100 px-3 py-1 font-mono text-xs font-semibold text-amber-900">
            Student governance
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-forest-dark sm:text-4xl">
            Councils &amp; leadership history
          </h2>
          <p className="mt-1 text-sm text-gray-600">
            The elected students running activities, domain competitions and
            regional outreach.
          </p>
        </div>

        <div
          role="group"
          aria-label="Select council year"
          className="relative flex w-full items-start gap-1 rounded-2xl border-2 border-forest-base/30 bg-sand-100 p-3 sm:gap-2 md:w-auto md:min-w-[380px]"
        >
          <span
            aria-hidden="true"
            className="absolute left-5 right-5 top-[26px] h-0.5 bg-forest-base/20"
          />
          {years.map((item, index) => {
            const active = item.id === activeYear;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item.id)}
                aria-pressed={active}
                className="relative z-10 flex flex-1 flex-col items-center gap-1.5 rounded-lg px-1 py-0.5"
              >
                <span
                  className={`grid h-7 w-7 place-items-center rounded-full border-2 font-mono text-[9px] font-bold transition-colors ${
                    active
                      ? "border-forest-dark bg-forest-base text-sand-50 shadow-tactile-sm"
                      : "border-forest-base/30 bg-sand-card text-forest-800"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={`whitespace-nowrap text-center font-mono text-[9px] leading-tight transition-colors sm:text-[10px] ${
                    active
                      ? "font-bold text-forest-dark"
                      : "font-semibold text-gray-600 hover:text-forest-dark"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {members.length ? (
        <div
          aria-live="polite"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {members.map((member) => (
            <article
              key={member.key}
              className="flex flex-col justify-between rounded-3xl border-2 border-forest-base bg-white p-6 shadow-tactile"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="rounded border border-forest-300 bg-forest-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-forest-800">
                    {member.tag}
                  </span>
                  <span className="font-mono text-xs text-gray-500">
                    {member.roll}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border font-mono text-sm font-bold ${ACCENT[member.accent]}`}
                    aria-hidden="true"
                  >
                    {member.initials}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold leading-tight text-forest-dark">
                      {member.name}
                    </h3>
                    <p className="font-mono text-xs font-semibold text-forest-700">
                      {member.role}
                    </p>
                  </div>
                </div>
                <p className="mt-3 font-hand text-lg leading-snug text-gray-600">
                  &ldquo;{member.quote}&rdquo;
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 font-mono text-xs text-gray-500">
                <span>Namdapha clan</span>
                <span className="inline-flex items-center gap-1 font-bold text-forest-800">
                  Verified
                  <BadgeCheck size={13} aria-hidden="true" />
                </span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border-2 border-dashed border-forest-base/30 bg-sand-100 p-6 text-center font-mono text-xs text-gray-600">
          This council year is being documented. Check the current council.
        </p>
      )}
    </div>
  );
}
