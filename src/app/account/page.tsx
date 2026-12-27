"use client";

import Link from "next/link";
import { ArrowRight, LogOut, ShieldCheck, Sparkles } from "lucide-react";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { useAuth } from "@/lib/auth/AuthProvider";
import { ROLE_BLURB, ROLE_LABEL } from "@/lib/roles";
import { formatDate, initials } from "@/lib/format";

export default function AccountPage() {
  const { ready, mode, profile, signOut } = useAuth();

  if (!ready) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 font-mono text-xs text-gray-500">
        Loading your profile…
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
        <Breadcrumb current="My account" />
        <div className="rounded-3xl border-2 border-forest-base bg-white p-8 shadow-tactile">
          <h1 className="font-serif text-3xl text-forest-dark">Not signed in</h1>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            Sign in to post in the Hub and to reach the council dashboard if you
            hold a staff role.
          </p>
          <Link
            href="/login?next=/account"
            className="btn mt-5 border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm"
          >
            Sign in
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  const staff = profile.role !== "student";

  return (
    <div className="texture-grid pb-24 pt-10">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Breadcrumb current="My account" />

        <div className="overflow-hidden rounded-3xl border-2 border-forest-base bg-white shadow-tactile">
          <div className="flex flex-wrap items-center gap-4 border-b-2 border-forest-base bg-sand-100 p-6 sm:p-8">
            <span
              aria-hidden="true"
              className="grid h-16 w-16 place-items-center rounded-2xl border-2 border-forest-dark bg-forest-base font-mono text-lg font-bold text-ochre-400"
            >
              {initials(profile.name)}
            </span>
            <div className="min-w-0">
              <h1 className="font-serif text-3xl leading-tight text-forest-dark">
                {profile.name}
              </h1>
              <p className="font-mono text-[11px] text-gray-600">{profile.email}</p>
              <p className="mt-1.5 inline-flex rounded border border-forest-300 bg-forest-100 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-forest-800">
                {ROLE_LABEL[profile.role]}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 md:grid-cols-2">
            <div>
              <h2 className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-forest-700">
                What this role means
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {ROLE_BLURB[profile.role]}
              </p>
              {profile.role === "moderator" ? (
                <p className="mt-2 font-mono text-[11px] leading-relaxed text-forest-800">
                  Domains: {profile.domains.join(", ") || "none assigned yet"}
                </p>
              ) : null}
            </div>
            <dl className="space-y-2">
              <div className="flex items-baseline justify-between border-b border-gray-100 pb-2">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-gray-500">
                  Member since
                </dt>
                <dd className="font-mono text-xs text-forest-dark">
                  {formatDate(profile.createdAt)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between border-b border-gray-100 pb-2">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-gray-500">
                  Status
                </dt>
                <dd className="font-mono text-xs text-forest-dark">
                  {profile.active ? "Active" : "Paused"}
                </dd>
              </div>
              <div className="flex items-baseline justify-between">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-gray-500">
                  Data mode
                </dt>
                <dd className="font-mono text-xs text-forest-dark">
                  {mode === "firebase" ? "Firestore" : "Browser demo"}
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-wrap gap-2 border-t-2 border-forest-base/10 bg-sand-50 p-6 sm:p-8">
            {staff ? (
              <Link
                href="/admin"
                className="btn border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm"
              >
                <ShieldCheck size={14} aria-hidden="true" />
                Open the dashboard
              </Link>
            ) : (
              <Link
                href="/the-hub#community"
                className="btn border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm"
              >
                <Sparkles size={14} aria-hidden="true" />
                Go to the community
              </Link>
            )}
            <button
              type="button"
              onClick={() => void signOut()}
              className="btn border-forest-base bg-white px-4 py-2.5 text-xs text-forest-dark shadow-tactile-sm hover:bg-sand-100"
            >
              <LogOut size={14} aria-hidden="true" />
              {mode === "local" ? "Reset demo session" : "Sign out"}
            </button>
          </div>
        </div>

        {mode === "local" ? (
          <p className="mt-4 rounded-xl border-2 border-amber-300 bg-amber-50 px-4 py-3 font-mono text-[10px] leading-relaxed text-amber-900">
            Demo mode: this profile exists only in your browser. Configure
            Firebase to create real accounts.
          </p>
        ) : null}
      </div>
    </div>
  );
}
