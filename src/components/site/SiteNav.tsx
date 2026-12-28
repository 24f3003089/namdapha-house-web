"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { NAV_LINKS, WHATSAPP_URL } from "@/content/site";
import { Crest } from "./Crest";

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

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
    return pathname.startsWith(href);
  }

  return (
    <nav
      aria-label="Primary"
      className="border-b border-border-dark bg-charcoal/95 backdrop-blur-md"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[60px] items-center justify-between gap-4 lg:h-[72px]">
          {/* Left: House Purple Emblem + Wordmark */}
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <Crest size={42} title="" />
            <span className="min-w-0 leading-none">
              <span className="block font-display text-[19px] font-semibold tracking-tight text-ivory">
                Namdapha
              </span>
              <span className="mt-1 block font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-dark">
                IIT Madras BS
              </span>
            </span>
          </Link>

          {/* Center: Single Unified 5-Item Navigation Menu */}
          <div className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-[15px] font-medium transition-colors duration-200 ${
                    active
                      ? "text-saffron"
                      : "text-ivory/85 hover:text-saffron"
                  }`}
                >
                  {link.label}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-saffron"
                    />
                  ) : null}
                </Link>
              );
            })}
          </div>

          {/* Right: Single Primary Join CTA (House Portal moved to footer per audit) */}
          <div className="hidden items-center lg:flex">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-secondary-dark min-h-[42px] px-5 text-[14px]"
            >
              Join community
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="grid h-11 w-11 place-items-center rounded-[8px] border border-border-control bg-espresso text-ivory transition-colors hover:border-saffron hover:text-saffron lg:hidden"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-border-dark bg-charcoal px-4 pb-6 pt-3 lg:hidden"
      >
        <ul className="space-y-1">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-[8px] px-3.5 py-2.5 text-[16px] font-medium transition-colors ${
                    active
                      ? "bg-espresso text-saffron"
                      : "text-ivory hover:bg-espresso"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className={active ? "text-saffron" : "text-muted-dark"}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer noopener"
            onClick={() => setOpen(false)}
            className="btn btn-primary-dark w-full"
          >
            Join community
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </nav>
  );
}
