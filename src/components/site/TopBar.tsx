import Link from "next/link";
import { HOUSE } from "@/content/site";

export function TopBar() {
  return (
    <div className="border-b border-forest-900 bg-forest-dark px-4 py-2 text-[11px] text-sand-200 sm:text-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="hidden shrink-0 rounded-full bg-ochre-400 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-forest-dark sm:inline-flex">
            Paradox &apos;26
          </span>
          <span className="flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-forest-300 sm:text-[11px]">
            <span className="live-dot" aria-hidden="true" />
            Live
          </span>
          <span className="truncate text-sand-100">
            Namdapha leads Group B in Inter-House Culturals &amp; Cricket
            qualifiers.
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-4 font-mono text-[11px]">
          <span className="hidden text-sand-300 lg:inline">
            {HOUSE.location} • {HOUSE.coords}
          </span>
          <Link
            href="/the-hub"
            className="text-sand-100 underline decoration-dotted underline-offset-4 transition-colors hover:text-ochre-400"
          >
            Portal login
          </Link>
        </div>
      </div>
    </div>
  );
}
