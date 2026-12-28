"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { PULSE_UPDATES } from "@/content/site";

export function CommunityPulse() {
  const [paused, setPaused] = useState(false);
  const track = [...PULSE_UPDATES, ...PULSE_UPDATES];

  return (
    <section
      aria-label="House announcements"
      className="border-y border-border-dark bg-espresso py-2.5"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex shrink-0 items-center gap-2">
          <span className="live-dot" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-saffron">
            Updates
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <div
            className={`ticker items-center gap-10 whitespace-nowrap ${
              paused ? "is-paused" : ""
            }`}
          >
            {track.map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-3 text-sm text-ivory/90"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Resume announcement ticker" : "Pause announcement ticker"}
          className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-[8px] border border-border-control bg-charcoal px-3 text-xs font-semibold text-ivory transition-colors hover:border-saffron hover:text-saffron"
        >
          {paused ? (
            <>
              <Play size={13} aria-hidden="true" />
              <span className="hidden sm:inline">Play</span>
            </>
          ) : (
            <>
              <Pause size={13} aria-hidden="true" />
              <span className="hidden sm:inline">Pause</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
