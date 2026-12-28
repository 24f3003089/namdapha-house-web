import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DOMAINS } from "@/content/site";

export function AllCommunitiesStrip() {
  return (
    <section
      aria-labelledby="home-communities-title"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            <span className="h-[2px] w-8 bg-gold-300" aria-hidden="true" />
            All {DOMAINS.length} communities
          </p>
          <h2
            id="home-communities-title"
            className="mt-3 font-display text-[clamp(1.875rem,3.2vw,2.5rem)] font-medium leading-tight tracking-tight text-ivory"
          >
            Find your tribe
          </h2>
        </div>
        <Link
          href="/events#communities"
          className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-saffron transition-colors hover:text-gold-300"
        >
          View schedules &amp; leads
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {DOMAINS.map((domain) => (
          <li key={domain.name}>
            <Link
              href={`/events?team=${encodeURIComponent(domain.name)}#communities`}
              className="card-dark card-dark-hover flex h-full flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="tag border border-border-dark bg-charcoal text-gold-300">
                    {domain.category}
                  </span>
                  <span className="text-xs text-muted-dark">
                    {domain.meetingTime}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[22px] font-medium text-ivory">
                  {domain.name}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted-dark">
                  {domain.focus}
                </p>
              </div>
              <p className="mt-5 text-sm font-semibold text-saffron">
                Lead: {domain.lead}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
