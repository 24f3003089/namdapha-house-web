"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  Award,
  ClipboardList,
  FolderOpen,
  Layers,
  LayoutDashboard,
  ListOrdered,
  LogIn,
  Mail,
  PenLine,
  ScrollText,
  ShieldAlert,
  ShieldCheck,
  Swords,
  Trophy,
  UserCog,
  Users2,
} from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { ROLE_LABEL, can, type Action } from "@/lib/roles";
import { Loading } from "./AdminUI";

const NAV: { href: string; label: string; icon: typeof LayoutDashboard; action?: Action }[] = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/content", label: "House content", icon: PenLine, action: "content:write" },
  { href: "/admin/council", label: "Council & legacy", icon: Users2, action: "council:write" },
  { href: "/admin/domains", label: "Activity domains", icon: Layers, action: "domains:write" },
  { href: "/admin/events", label: "Events", icon: Swords, action: "events:write" },
  { href: "/admin/winners", label: "Results", icon: Trophy, action: "winners:write" },
  { href: "/admin/points", label: "Points & leaderboard", icon: ListOrdered, action: "points:write" },
  { href: "/admin/resources", label: "Resource library", icon: FolderOpen, action: "resources:write" },
  { href: "/admin/certificates", label: "Certificates", icon: Award, action: "certificates:write" },
  { href: "/admin/emails", label: "Email drafter", icon: Mail, action: "emails:write" },
  { href: "/admin/moderation", label: "Community moderation", icon: ShieldCheck, action: "moderation:write" },
  { href: "/admin/users", label: "People & roles", icon: UserCog, action: "users:write" },
  { href: "/admin/audit", label: "Audit log", icon: ScrollText, action: "audit:read" },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { ready, mode, profile, signOut } = useAuth();

  if (!ready) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <Loading label="Checking your access" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20">
        <div className="rounded-3xl border-2 border-forest-base bg-white p-8 text-center shadow-tactile">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border-2 border-forest-dark bg-forest-base text-ochre-400">
            <ShieldAlert size={26} aria-hidden="true" />
          </span>
          <h1 className="mt-4 font-serif text-3xl text-forest-dark">
            Staff sign-in required
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            The dashboard is limited to the house council. Sign in with the
            account that holds your admin role.
          </p>
          <Link
            href="/login?next=/admin"
            className="btn mt-5 border-forest-dark bg-forest-base px-5 py-2.5 text-sm text-sand-50 shadow-tactile hover:bg-forest-900"
          >
            <LogIn size={15} aria-hidden="true" />
            Sign in
          </Link>
        </div>
      </div>
    );
  }

  if (!profile.active || profile.role === "student") {
    return (
      <div className="mx-auto max-w-xl px-4 py-20">
        <div className="rounded-3xl border-2 border-forest-base bg-white p-8 text-center shadow-tactile">
          <h1 className="font-serif text-3xl text-forest-dark">
            No dashboard access
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            You are signed in as a student. Ask a Super Admin to assign you a
            council role, then reload this page.
          </p>
          <Link
            href="/"
            className="btn mt-5 border-forest-base bg-sand-100 px-5 py-2.5 text-sm text-forest-dark shadow-tactile-sm"
          >
            Back to the house
          </Link>
        </div>
      </div>
    );
  }

  const links = NAV.filter((item) => !item.action || can(profile, item.action));

  return (
    <div className="bg-sand-100/60">
      {mode === "local" ? (
        <div className="border-b-2 border-ochre-600 bg-ochre-400 px-4 py-2 text-center font-mono text-[11px] font-bold text-forest-dark">
          Demo mode — data is stored in this browser only. Add your Firebase keys
          (docs/FIREBASE_SETUP.md) to go live.
        </div>
      ) : null}

      <div className="mx-auto flex max-w-[96rem] flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:px-8">
        <aside className="lg:w-64 lg:shrink-0">
          <div className="rounded-2xl border-2 border-forest-dark bg-forest-dark p-4 text-sand-50 shadow-tactile lg:sticky lg:top-32">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ochre-400">
              Control room
            </p>
            <p className="mt-1 font-serif text-2xl leading-tight text-white">
              Namdapha House
            </p>
            <div className="mt-3 rounded-xl border border-forest-800 bg-forest-base p-3">
              <p className="truncate text-xs font-bold text-sand-50">
                {profile.name}
              </p>
              <p className="mt-0.5 truncate font-mono text-[10px] text-sand-300">
                {profile.email}
              </p>
              <p className="mt-2 inline-flex rounded border border-ochre-600 bg-ochre-400/15 px-2 py-0.5 font-mono text-[10px] font-bold text-ochre-400">
                {ROLE_LABEL[profile.role]}
              </p>
              {profile.role === "moderator" ? (
                <p className="mt-2 font-mono text-[10px] leading-relaxed text-sand-300">
                  Domains: {profile.domains.join(", ") || "none assigned"}
                </p>
              ) : null}
            </div>

            <nav aria-label="Dashboard" className="mt-3">
              <ul className="no-scrollbar flex gap-1 overflow-x-auto lg:flex-col lg:gap-0.5">
                {links.map((item) => {
                  const active =
                    item.href === "/admin"
                      ? pathname === "/admin"
                      : pathname.startsWith(item.href);
                  const Icon = item.icon;
                  return (
                    <li key={item.href} className="shrink-0 lg:w-full">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center gap-2 rounded-lg px-2.5 py-2 font-mono text-[11px] font-semibold transition-colors ${
                          active
                            ? "bg-ochre-400 text-forest-dark"
                            : "text-sand-200 hover:bg-forest-base hover:text-white"
                        }`}
                      >
                        <Icon size={14} aria-hidden="true" />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-forest-800 pt-3">
              <Link
                href="/"
                className="font-mono text-[10px] text-sand-300 underline decoration-dotted underline-offset-4 hover:text-white"
              >
                View site
              </Link>
              <button
                type="button"
                onClick={() => void signOut()}
                className="font-mono text-[10px] text-sand-300 underline decoration-dotted underline-offset-4 hover:text-white"
              >
                {mode === "local" ? "Reset demo" : "Sign out"}
              </button>
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-gray-600">
            <ClipboardList size={12} aria-hidden="true" />
            Admin dashboard
            <span aria-hidden="true">/</span>
            <span className="text-forest-800">
              {links.find((item) =>
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href),
              )?.label ?? "Overview"}
            </span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
