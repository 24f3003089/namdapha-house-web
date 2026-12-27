"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Database, RefreshCw, ShieldAlert, Sparkles } from "lucide-react";
import {
  AdminPageHeader,
  Badge,
  Notice,
  Panel,
  StatCard,
} from "@/components/admin/AdminUI";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useCollection } from "@/lib/data/hooks";
import { getStore } from "@/lib/data/store";
import { logAudit } from "@/lib/data/audit";
import { useToast } from "@/components/ui/Toast";
import { relativeTime } from "@/lib/format";
import { can } from "@/lib/roles";
import type {
  ActivityRecord,
  ArenaEvent,
  AuditLog,
  Certificate,
  Report,
  Resource,
  Student,
  Thread,
  Profile,
} from "@/lib/types";

export default function AdminOverviewPage() {
  const { profile, mode } = useAuth();
  const { toast } = useToast();
  const [seeding, setSeeding] = useState(false);

  const { rows: students } = useCollection<Student>("students");
  const { rows: activities } = useCollection<ActivityRecord>("activities");
  const { rows: events } = useCollection<ArenaEvent>("events");
  const { rows: reports } = useCollection<Report>("reports");
  const { rows: threads } = useCollection<Thread>("threads");
  const { rows: certificates } = useCollection<Certificate>("certificates");
  const { rows: resources } = useCollection<Resource>("resources");
  const { rows: audit } = useCollection<AuditLog>("auditLogs");
  const { rows: people } = useCollection<Profile>("users");

  const pending = activities.filter((row) => row.status === "pending");
  const openReports = reports.filter((row) => row.status === "open");
  const upcoming = events.filter(
    (row) => row.status === "upcoming" || row.status === "live",
  );

  const recent = useMemo(
    () =>
      [...audit]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 8),
    [audit],
  );

  async function loadStarterData() {
    if (!profile) return;
    if (
      !window.confirm(
        "Write the starter content (content, council, domains, events, registry, points, resources, threads, certificates, email templates) to the active database? Existing documents with the same ids are replaced.",
      )
    ) {
      return;
    }
    setSeeding(true);
    try {
      const count = await getStore().seed();
      await logAudit(
        profile,
        "settings:seed",
        "database",
        `Loaded ${count} starter documents`,
      );
      toast({
        title: "Starter data loaded",
        description: `${count} documents written. Reload the public pages to see them.`,
        tone: "success",
      });
    } catch (error) {
      toast({
        title: "Seed failed",
        description:
          error instanceof Error ? error.message : "Check your Firestore rules.",
        tone: "error",
      });
    } finally {
      setSeeding(false);
    }
  }

  return (
    <div>
      <AdminPageHeader
        eyebrow="Division 3 • Central dashboard"
        title="House operations"
        description="One place to run every division: content, council, events, results, points, resources, certificates, email and community moderation."
        actions={
          <>
            {can(profile, "settings:write") ? (
              <button
                type="button"
                onClick={loadStarterData}
                disabled={seeding}
                className="btn border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm hover:bg-forest-900"
              >
                {seeding ? (
                  <RefreshCw size={14} className="animate-spin" aria-hidden="true" />
                ) : (
                  <Database size={14} aria-hidden="true" />
                )}
                Load starter data
              </button>
            ) : null}
            <Link
              href="/the-arena"
              className="btn border-forest-base bg-white px-4 py-2.5 text-xs text-forest-dark shadow-tactile-sm hover:bg-sand-100"
            >
              <Sparkles size={14} aria-hidden="true" />
              View the Arena
            </Link>
          </>
        }
      />

      {mode === "local" ? (
        <div className="mb-6">
          <Notice tone="warn">
            <strong>Demo mode.</strong> Every number below comes from this
            browser&apos;s localStorage. Follow{" "}
            <code className="rounded bg-white/60 px-1">docs/FIREBASE_SETUP.md</code>{" "}
            to connect Firestore and Firebase Auth, then seed the project from
            this page.
          </Notice>
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard
          label="Registered members"
          value={students.length}
          hint={`${students.filter((row) => row.eligible).length} eligible for points`}
        />
        <StatCard
          label="Verified activity records"
          value={activities.filter((row) => row.status === "verified").length}
          hint={`${pending.length} awaiting verification`}
          tone={pending.length ? "amber" : "sand"}
        />
        <StatCard
          label="Upcoming events"
          value={upcoming.length}
          hint={`${events.length} in the calendar`}
          tone="forest"
        />
        <StatCard
          label="Open reports"
          value={openReports.length}
          hint={`${threads.filter((row) => row.hidden).length} hidden threads`}
          tone={openReports.length ? "alert" : "sand"}
        />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Certificates issued" value={certificates.filter((row) => row.status === "issued").length} />
        <StatCard label="Resources" value={resources.length} />
        <StatCard label="Community threads" value={threads.length} />
        <StatCard label="Staff accounts" value={people.filter((row) => row.role !== "student").length} />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Panel
          title="Needs attention"
          description="Queues that block a division from moving forward"
        >
          <ul className="space-y-2">
            <QueueRow
              href="/admin/points"
              icon={<ShieldAlert size={14} aria-hidden="true" />}
              title={`${pending.length} activity record${pending.length === 1 ? "" : "s"} pending`}
              body="Nothing reaches the public leaderboard until it is verified."
              tone={pending.length ? "amber" : "gray"}
            />
            <QueueRow
              href="/admin/moderation"
              icon={<ShieldAlert size={14} aria-hidden="true" />}
              title={`${openReports.length} community report${openReports.length === 1 ? "" : "s"} open`}
              body="Review the thread, then resolve or dismiss the report."
              tone={openReports.length ? "red" : "gray"}
            />
            <QueueRow
              href="/admin/certificates"
              icon={<Sparkles size={14} aria-hidden="true" />}
              title={`${certificates.length} certificate${certificates.length === 1 ? "" : "s"} in the register`}
              body="Issue a certificate from any published result, then share the verify link."
              tone="forest"
            />
          </ul>
        </Panel>

        <Panel
          title="Recent audit trail"
          description="Who changed what, and when"
          actions={
            <Link
              href="/admin/audit"
              className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-forest-700 underline decoration-dotted underline-offset-4"
            >
              Full log
              <ArrowRight size={11} aria-hidden="true" />
            </Link>
          }
        >
          {recent.length ? (
            <ul className="space-y-2.5">
              {recent.map((row) => (
                <li key={row.id} className="border-b border-gray-100 pb-2.5 last:border-b-0 last:pb-0">
                  <p className="text-xs font-bold text-forest-dark">
                    {row.actorName}{" "}
                    <span className="font-mono text-[10px] font-normal text-gray-500">
                      · {row.action}
                    </span>
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[10px] text-gray-500">
                    {row.target} — {row.detail || "no detail"} ·{" "}
                    {relativeTime(row.createdAt)}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="font-mono text-[11px] leading-relaxed text-gray-500">
              No entries yet. Every admin save writes a line here automatically.
            </p>
          )}
        </Panel>
      </div>

      <Panel
        title="Next actions"
        description="Shortcuts the brief asks for"
        className="mt-6"
      >
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: "/admin/content", label: "Update the house story" },
            { href: "/admin/events", label: "Publish an event" },
            { href: "/admin/winners", label: "Record a result" },
            { href: "/admin/points", label: "Import the activity sheet" },
            { href: "/admin/emails", label: "Draft a winner email" },
            { href: "/admin/users", label: "Assign a moderator" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between rounded-xl border border-gray-200 bg-sand-50 px-3 py-2.5 text-xs font-bold text-forest-dark transition-colors hover:border-forest-300 hover:bg-forest-50"
            >
              {item.label}
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </Panel>

    </div>
  );
}

function QueueRow({
  href,
  icon,
  title,
  body,
  tone,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  body: string;
  tone: "amber" | "red" | "forest" | "gray";
}) {
  return (
    <li>
      <Link
        href={href}
        className="flex items-start justify-between gap-3 rounded-xl border border-gray-200 bg-sand-50 px-3 py-2.5 transition-colors hover:border-forest-300 hover:bg-forest-50"
      >
        <span className="flex min-w-0 items-start gap-2.5">
          <span className="mt-0.5 text-forest-700">{icon}</span>
          <span>
            <span className="block text-xs font-bold text-forest-dark">{title}</span>
            <span className="mt-0.5 block font-mono text-[10px] leading-relaxed text-gray-500">
              {body}
            </span>
          </span>
        </span>
        <Badge tone={tone}>{tone === "gray" ? "clear" : "action"}</Badge>
      </Link>
    </li>
  );
}
