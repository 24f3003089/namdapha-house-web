"use client";

import Link from "next/link";
import { ArrowUpRight, Compass, RotateCcw } from "lucide-react";
import {
  BIODIVERSITY,
  DISCLOSURE,
  HOUSE,
  NAV_LINKS,
  PORTAL_URL,
  SOCIALS,
} from "@/content/site";
import { Crest } from "./Crest";
import { FooterShader } from "./FooterShader";
import { triggerReplayIntro } from "@/components/intro/CinematicPortal";

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-oxblood/80 bg-charcoal pb-10 pt-14 text-ivory/85">
      {/* Subtle warm ember shader glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <FooterShader className="h-full w-full opacity-35" />
        <div className="absolute inset-0 bg-charcoal/58" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 85% 70% at 50% 10%, rgba(102,31,25,0.22) 0%, rgba(24,15,13,0.78) 62%, #180f0d 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-3.5 md:col-span-1">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-saffron/25 bg-charcoal-soft">
                <Crest size={26} title="" />
              </span>
              <div>
                <span className="block font-display text-lg font-bold tracking-[0.14em] text-ivory">
                  NAMDAPHA
                </span>
                <span className="block font-display text-[9px] tracking-[0.42em] text-saffron">
                  {HOUSE.subbrand}
                </span>
              </div>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-ivory/65">
              {HOUSE.tagline} The student house of the {HOUSE.programme} —{" "}
              {HOUSE.members} learners rooted across India.
            </p>
            <p className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-saffron-soft/80">
              <Compass size={12} aria-hidden="true" />
              {HOUSE.coords} · {HOUSE.location}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-saffron">
              Explore
            </h2>
            <ul className="space-y-2 text-xs text-ivory/75">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-saffron"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/the-house"
                  className="transition-colors hover:text-saffron"
                >
                  House Lore &amp; Pillars
                </Link>
              </li>
              <li>
                <Link
                  href="/verify"
                  className="transition-colors hover:text-saffron"
                >
                  Certificate Verifier
                </Link>
              </li>
            </ul>
          </div>

          {/* Biodiversity Lore */}
          <div>
            <h2 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-saffron">
              Guardians of Namdapha
            </h2>
            <ul className="space-y-1.5 text-xs text-ivory/70">
              {BIODIVERSITY.map((species) => (
                <li key={species.name} className="flex items-center justify-between gap-2">
                  <span>{species.name}</span>
                  <span className="font-mono text-[10px] text-ivory/40">
                    {species.tag}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Replay */}
          <div>
            <h2 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-saffron">
              Connect
            </h2>
            <ul className="space-y-2 text-xs text-ivory/75">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-saffron"
                  >
                    {social.label}
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={PORTAL_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-saffron"
                >
                  Official Portal
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </li>
            </ul>

            <button
              type="button"
              onClick={triggerReplayIntro}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-oxblood bg-charcoal-soft/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/80 transition-colors hover:border-saffron/60 hover:text-saffron"
            >
              <RotateCcw size={11} aria-hidden="true" />
              Replay intro portal
            </button>
          </div>
        </div>

        <p className="mb-6 max-w-3xl rounded-xl border border-oxblood/60 bg-charcoal-soft/75 p-3.5 font-mono text-[11px] leading-relaxed text-ivory/60">
          {DISCLOSURE}
        </p>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-oxblood/50 pt-6 font-mono text-[11px] text-ivory/50 sm:flex-row sm:items-center">
          <p>
            © 2026 {HOUSE.name} · {HOUSE.programme}.
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Built by Namdapha WebOps</span>
            <span aria-hidden="true">·</span>
            <span className="text-saffron-soft/80">{HOUSE.tagline}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
