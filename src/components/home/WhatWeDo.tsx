import { BookOpen, Sparkles, Users } from "lucide-react";
import { WHAT_WE_DO } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

const ICONS = {
  book: BookOpen,
  sparkles: Sparkles,
  users: Users,
} as const;

const TONE = {
  book: "bg-forest-100 text-forest-800 border-forest-300",
  sparkles: "bg-amber-100 text-amber-900 border-amber-300",
  users: "bg-emerald-100 text-emerald-800 border-emerald-300",
} as const;

export function WhatWeDo() {
  return (
    <section
      aria-labelledby="what-we-do-title"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end">
        <div>
          <p className="inline-block rounded-full border border-amber-300 bg-amber-100 px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-amber-900">
            What we actually do
          </p>
          <h2
            id="what-we-do-title"
            className="mt-3 text-3xl font-extrabold text-forest-dark sm:text-4xl"
          >
            A house is a promise you keep
            <span className="block font-serif font-normal italic text-forest-700">
              for someone else&apos;s term
            </span>
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-gray-600 md:justify-self-end md:text-base">
          No campus corridors, no hostels. What we do have is a calendar full of
          reasons to show up — study pods before every quiz, eleven activity
          communities, and city chapters that meet for chai.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {WHAT_WE_DO.map((item, index) => {
          const Icon = ICONS[item.icon];
          return (
            <Reveal key={item.title} delay={index * 80}>
              <article className="group relative h-full overflow-hidden rounded-3xl border-2 border-forest-base bg-sand-card p-6 shadow-tactile transition-transform duration-300 hover:-translate-y-0.5">
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-3 font-mono text-4xl font-bold text-forest-base/10"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={`grid h-12 w-12 place-items-center rounded-2xl border ${TONE[item.icon]}`}
                >
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-forest-dark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.blurb}
                </p>
                <p className="mt-4 border-t border-dashed border-forest-base/20 pt-3 font-mono text-[10px] uppercase tracking-wider text-forest-800">
                  {item.note}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
