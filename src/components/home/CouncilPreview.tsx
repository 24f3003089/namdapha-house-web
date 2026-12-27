import Link from "next/link";
import { ArrowRight, BadgeCheck, Landmark } from "lucide-react";
import { COUNCIL } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

const ACCENT = {
  forest: "bg-forest-100 text-forest-base border-forest-300",
  amber: "bg-amber-100 text-amber-800 border-amber-300",
  emerald: "bg-emerald-100 text-emerald-800 border-emerald-300",
} as const;

export function CouncilPreview() {
  const council = COUNCIL["2026"].slice(0, 3);

  return (
    <section
      aria-labelledby="council-preview-title"
      className="border-y-2 border-forest-base/15 bg-sand-100/70 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-1 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-forest-800">
              <Landmark size={15} aria-hidden="true" />
              Elected by the house
            </p>
            <h2
              id="council-preview-title"
              className="text-3xl font-extrabold text-forest-dark sm:text-4xl"
            >
              The 2026–27 council
            </h2>
            <p className="mt-1 max-w-xl text-sm text-gray-600 sm:text-base">
              Six students who answer the 2 AM messages, book the rooms, argue
              for the budget and keep every regional chapter in the loop.
            </p>
          </div>
          <Link
            href="/the-legacy#council"
            className="btn w-fit border-forest-base bg-sand-card px-4 py-2.5 text-xs text-forest-dark shadow-tactile-sm hover:bg-white"
          >
            Meet all six &amp; past councils
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {council.map((member, index) => (
            <Reveal key={member.name} delay={index * 80}>
              <article className="flex h-full flex-col justify-between rounded-3xl border-2 border-forest-base bg-white p-6 shadow-tactile">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded border border-forest-300 bg-forest-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-forest-800">
                      {member.tag}
                    </span>
                    <span className="font-mono text-[11px] text-gray-500">
                      {member.roll}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <span
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border font-mono text-sm font-bold ${ACCENT[member.accent]}`}
                      aria-hidden="true"
                    >
                      {member.initials}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold leading-tight text-forest-dark">
                        {member.name}
                      </h3>
                      <p className="font-mono text-[11px] font-semibold text-forest-700">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 font-hand text-xl leading-snug text-gray-600">
                    &ldquo;{member.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-4 flex items-center gap-1.5 border-t border-gray-100 pt-3 font-mono text-[10px] font-bold uppercase tracking-wider text-forest-800">
                  <BadgeCheck size={13} aria-hidden="true" />
                  Verified member
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
