"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, ShieldCheck, UserRound, X } from "lucide-react";
import { NAV_LINKS } from "@/content/site";
import { useAuth } from "@/lib/auth/AuthProvider";
import { Crest } from "./Crest";

const MOBILE_SUBTITLE: Record<string, string> = {
  "/": "Ecosystem, highlights & pulse",
  "/council": "Elected leaders & regional chapters",
  "/teams": "Domains, events & arena standings",
  "/resources": "PYQs, notes, forms & quick tools",
};

export function SiteNav() {
  const pathname = usePathname();
  const { ready, profile } = useAuth();
  const [open, setOpen] = useState(false);

  const isStaff = Boolean(profile && profile.role !== "student");
  const portalHref = isStaff ? "/admin" : profile ? "/account" : "/login";
  const portalLabel = isStaff ? "House Portal" : profile ? "House Portal" : "House Portal";

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    if (href === "/council") {
      return pathname.startsWith("/council") || pathname.startsWith("/the-legacy");
    }
    if (href === "/teams") {
      return pathname.startsWith("/teams") || pathname.startsWith("/the-arena");
    }
    if (href === "/resources") {
      return pathname.startsWith("/resources") || pathname.startsWith("/the-hub");
    }
    return pathname.startsWith(href);
  }

  return (
    <nav
      aria-label="Primary"
      className="border-b border-oxblood/75 bg-charcoal/90 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[70px] items-center justify-between gap-4">
          {/* Left: Original Purple Namdapha Logo + Wordmark */}
          <Link href="/" className="group flex shrink-0 items-center gap-3">
            <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-saffron/25 bg-charcoal-soft shadow-[inset_0_1px_0_rgba(255,181,55,0.16)] transition-transform duration-300 group-hover:scale-[1.04]">
              <Crest size={28} title="" />
            </span>
            <span className="min-w-0 leading-none">
              <span className="block font-display text-base font-bold tracking-[0.14em] text-ivory sm:text-[17px]">
                NAMDAPHA{" "}
                <span className="text-saffron font-semibold">HOUSE</span>
              </span>
              <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[0.2em] text-ivory/55">
                IIT Madras BS Degree
              </span>
            </span>
          </Link>

          {/* Center: Clean Dark Navigation Links with Saffron Gold active underline */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors ${
                    active
                      ? "text-saffron"
                      : "text-ivory/80 hover:text-ivory"
                  }`}
                >
                  {link.label}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-[17px] h-[2px] rounded-full bg-gradient-to-r from-ember via-saffron to-ember shadow-[0_0_12px_rgba(255,181,55,0.7)]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </div>

          {/* Right: Highlighted House Portal CTA Button */}
          <div className="hidden items-center gap-2.5 sm:flex">
            <Link
              href={portalHref}
              className="btn btn-ember px-5 py-2.5 text-xs uppercase tracking-[0.08em]"
            >
              {isStaff ? (
                <ShieldCheck size={14} aria-hidden="true" />
              ) : (
                <UserRound size={14} aria-hidden="true" />
              )}
              <span>{ready ? portalLabel : "House Portal"}</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-xl border border-oxblood bg-charcoal-soft text-ivory transition-colors hover:border-saffron/60 hover:text-saffron lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-oxblood/70 bg-charcoal px-4 pb-6 pt-3 lg:hidden"
      >
        <ul className="space-y-1.5">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-3 transition-colors ${
                    active
                      ? "border-saffron/45 bg-oxblood/35 text-saffron"
                      : "border-transparent bg-charcoal-soft/60 text-ivory/85 hover:border-oxblood hover:text-ivory"
                  }`}
                >
                  <span>
                    <span className="block text-sm font-semibold">{link.label}</span>
                    <span className="block font-mono text-[10px] text-ivory/50">
                      {MOBILE_SUBTITLE[link.href]}
                    </span>
                  </span>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className={active ? "text-saffron" : "text-ivory/40"}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-4">
          <Link
            href={portalHref}
            onClick={() => setOpen(false)}
            className="btn btn-ember w-full px-5 py-3 text-xs uppercase tracking-[0.08em]"
          >
            <UserRound size={15} aria-hidden="true" />
            {ready ? portalLabel : "House Portal"}
          </Link>
        </div>
      </div>
    </nav>
  );
}
