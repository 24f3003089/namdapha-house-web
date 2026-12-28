"use client";

import Link from "next/link";
import { ArrowUpRight, Lock, RotateCcw } from "lucide-react";
import {
  DISCLOSURE,
  HOUSE,
  NAV_LINKS,
  PORTAL_URL,
  SOCIALS,
} from "@/content/site";
import { Crest } from "./Crest";
import { useAuth } from "@/lib/auth/AuthProvider";
import { triggerReplayIntro } from "@/components/intro/CinematicPortal";

export function SiteFooter() {
  const { profile } = useAuth();
  const isStaff = Boolean(profile && profile.role !== "student");
  const portalHref = isStaff ? "/admin" : profile ? "/account" : "/login";

  return (
    <footer className="border-t border-border-dark bg-charcoal pb-10 pt-14 text-ivory">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Crest size={40} title="" />
              <div>
                <span className="block font-display text-lg font-semibold text-ivory">
                  Namdapha House
                </span>
                <span className="block font-sans text-xs text-muted-dark">
                  {HOUSE.programme}
                </span>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-dark">
              {HOUSE.tagline} A student community spanning 32 states and 14
              countries.
            </p>
            <p className="font-mono text-xs text-muted-dark">
              {HOUSE.coords} · {HOUSE.location}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="mb-3 font-sans text-sm font-semibold text-saffron">
              Navigation
            </h2>
            <ul className="space-y-2 text-sm text-ivory/85">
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
                  href="/verify"
                  className="transition-colors hover:text-saffron"
                >
                  Certificate verifier
                </Link>
              </li>
            </ul>
          </div>

          {/* Channels */}
          <div>
            <h2 className="mb-3 font-sans text-sm font-semibold text-saffron">
              Official channels
            </h2>
            <ul className="space-y-2 text-sm text-ivory/85">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-saffron"
                  >
                    {social.label}
                    <ArrowUpRight size={13} aria-hidden="true" />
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
                  Official house site
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* House Portal (moved from header per audit) & Credits */}
          <div>
            <h2 className="mb-3 font-sans text-sm font-semibold text-saffron">
              Staff &amp; tools
            </h2>
            <ul className="space-y-2 text-sm text-ivory/85">
              <li>
                <Link
                  href={portalHref}
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-saffron"
                >
                  <Lock size={13} aria-hidden="true" />
                  House Portal (Protected)
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={triggerReplayIntro}
                  className="inline-flex items-center gap-1.5 text-sm text-muted-dark transition-colors hover:text-saffron"
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  Replay opening portal
                </button>
              </li>
            </ul>

            <details className="mt-4 rounded-[8px] border border-border-dark bg-espresso px-3 py-2 text-xs text-muted-dark">
              <summary className="cursor-pointer font-semibold text-saffron">
                Photography credits
              </summary>
              <p className="mt-2 leading-relaxed">
                Rohit Naniwadekar · Wikimedia Commons:{" "}
                <a
                  href="https://commons.wikimedia.org/wiki/File:Landscape_Namdapha_Forest_IMG_2591_19.jpg"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="underline hover:text-ivory"
                >
                  Forest
                </a>{" "}
                ·{" "}
                <a
                  href="https://commons.wikimedia.org/wiki/File:Namdapha_River.jpg"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="underline hover:text-ivory"
                >
                  River
                </a>{" "}
                ·{" "}
                <a
                  href="https://commons.wikimedia.org/wiki/File:Forest_snow_Namdapha_IMG_3373_03.jpg"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="underline hover:text-ivory"
                >
                  Near Deban
                </a>
                . Displayed cropped under{" "}
                <a
                  href="https://creativecommons.org/licenses/by-sa/4.0/"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="underline hover:text-ivory"
                >
                  CC BY-SA 4.0
                </a>
                .
              </p>
            </details>
          </div>
        </div>

        <p className="mb-6 max-w-3xl rounded-[12px] border border-border-dark bg-espresso p-4 text-xs leading-relaxed text-muted-dark">
          {DISCLOSURE}
        </p>

        <div className="flex flex-col items-start justify-between gap-2 border-t border-border-dark pt-6 text-xs text-muted-dark sm:flex-row sm:items-center">
          <p>
            © 2026 {HOUSE.name} · {HOUSE.programme}.
          </p>
          <p>Built by Namdapha WebOps · {HOUSE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
