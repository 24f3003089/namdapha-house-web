import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { FEATURED_EVENT } from "@/content/site";
import { RsvpButton } from "@/components/site/RsvpButton";

const TESTIMONIAL = {
  quote:
    "Studying online can feel isolating, but Namdapha gave me a study pod that turned into real friends. We met at the Patna hub and ended up winning our first SIH hackathon together.",
  name: "Shivesh S.",
  meta: "BS in Data Science • 23f2... • Patna Hub",
  initials: "SS",
};

export function Spotlight() {
  const filled = Math.round((FEATURED_EVENT.taken / FEATURED_EVENT.seats) * 100);

  return (
    <section
      aria-labelledby="spotlight-title"
      className="border-y-2 border-forest-dark bg-forest-base py-16 text-sand-50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-3">
          <div className="relative overflow-hidden rounded-3xl border-2 border-forest-700 bg-forest-900/70 p-6 sm:p-8 lg:col-span-2">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-ochre-400 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-forest-dark">
                Next flagship event
              </span>
              <span className="font-mono text-xs text-sand-300">
                {FEATURED_EVENT.date}
              </span>
            </div>

            <h2
              id="spotlight-title"
              className="text-2xl font-bold text-white sm:text-3xl"
            >
              {FEATURED_EVENT.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-sand-200">
              {FEATURED_EVENT.blurb}
            </p>

            <div className="mt-6 max-w-md">
              <div className="flex items-center justify-between font-mono text-[11px] text-sand-300">
                <span>{FEATURED_EVENT.host}</span>
                <span>
                  {FEATURED_EVENT.taken} / {FEATURED_EVENT.seats} seats
                </span>
              </div>
              <div
                className="mt-1.5 h-2.5 overflow-hidden rounded-full border border-forest-600 bg-forest-950"
                role="progressbar"
                aria-valuenow={filled}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${FEATURED_EVENT.taken} of ${FEATURED_EVENT.seats} seats claimed`}
              >
                <div
                  className="h-full rounded-full bg-ochre-400"
                  style={{ width: `${filled}%` }}
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <RsvpButton
                event={FEATURED_EVENT.title}
                date={FEATURED_EVENT.date}
              />
              <Link
                href="/the-hub"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-sand-200 underline decoration-dotted underline-offset-4 transition-colors hover:text-white"
              >
                Explore the student hub
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border-2 border-forest-dark bg-sand-card p-6 text-forest-dark shadow-tactile sm:p-8">
            <div className="mb-2 flex gap-1 text-amber-500" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} size={15} className="fill-amber-400" />
              ))}
            </div>
            <p className="font-serif text-lg italic leading-snug text-gray-800 sm:text-xl">
              &ldquo;{TESTIMONIAL.quote}&rdquo;
            </p>
            <div className="mt-4 flex items-center gap-3 border-t border-gray-200 pt-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-forest-300 bg-forest-100 font-mono text-sm font-bold text-forest-base">
                {TESTIMONIAL.initials}
              </span>
              <div>
                <p className="text-xs font-bold">{TESTIMONIAL.name}</p>
                <p className="font-mono text-[11px] text-gray-500">
                  {TESTIMONIAL.meta}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
