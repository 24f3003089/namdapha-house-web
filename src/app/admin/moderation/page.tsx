"use client";

import { useMemo, useState } from "react";
import { Eye, EyeOff, Lock, Pin, ShieldCheck, Trash2, Unlock } from "lucide-react";
import {
  AdminPageHeader,
  Badge,
  Notice,
  Panel,
  RowActions,
  StatCard,
  TableShell,
  Td,
} from "@/components/admin/AdminUI";
import { useToast } from "@/components/ui/Toast";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useCollection } from "@/lib/data/hooks";
import { getStore } from "@/lib/data/store";
import { logAudit } from "@/lib/data/audit";
import { formatDateTime } from "@/lib/format";
import type { Report, Thread } from "@/lib/types";

export default function AdminModerationPage() {
  const { profile } = useAuth();
  const { toast } = useToast();
  const { rows: threads } = useCollection<Thread>("threads");
  const { rows: reports } = useCollection<Report>("reports");
  const [filter, setFilter] = useState<"all" | "visible" | "hidden">("all");

  const openReports = reports.filter((row) => row.status === "open");
  const visibleThreads = useMemo(() => {
    const sorted = [...threads].sort(
      (a, b) =>
        Number(b.pinned) - Number(a.pinned) ||
        (b.createdAt ?? "").localeCompare(a.createdAt ?? ""),
    );
    if (filter === "visible") return sorted.filter((row) => !row.hidden);
    if (filter === "hidden") return sorted.filter((row) => row.hidden);
    return sorted;
  }, [threads, filter]);

  async function patchThread(thread: Thread, patch: Partial<Thread>, detail: string) {
    if (!profile) return;
    await getStore().patch("threads", thread.id, patch as Record<string, unknown>);
    await logAudit(profile, "moderation:write", `threads/${thread.id}`, detail);
    toast({ title: "Thread updated", tone: "info" });
  }

  async function removeThread(thread: Thread) {
    if (!profile) return;
    if (!window.confirm(`Delete "${thread.title}" and leave its reports orphaned?`)) return;
    await getStore().remove("threads", thread.id);
    await logAudit(profile, "moderation:write", `threads/${thread.id}`, `Deleted ${thread.title}`);
    toast({ title: "Thread deleted", tone: "info" });
  }

  async function setReportStatus(report: Report, status: Report["status"]) {
    if (!profile) return;
    await getStore().patch("reports", report.id, { status });
    await logAudit(
      profile,
      "moderation:write",
      `reports/${report.id}`,
      `${status} · ${report.reason}`,
    );
    toast({ title: `Report ${status}`, tone: status === "resolved" ? "success" : "info" });
  }

  return (
    <div>
      <AdminPageHeader
        eyebrow="The Hub • Community"
        title="Community moderation"
        description="Pin announcements, hide or lock threads, and clear the report queue. Hidden threads disappear from the public Hub immediately."
      />

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Threads" value={threads.length} />
        <StatCard label="Hidden" value={threads.filter((row) => row.hidden).length} tone={threads.some((row) => row.hidden) ? "amber" : "sand"} />
        <StatCard label="Open reports" value={openReports.length} tone={openReports.length ? "alert" : "sand"} />
        <StatCard label="Pinned" value={threads.filter((row) => row.pinned).length} />
      </div>

      <Panel
        title="Report queue"
        description="Reports filed from any thread or comment"
        className="mb-6"
      >
        <TableShell
          headers={["Target", "Reason", "Reporter", "Filed", "Status", ""]}
          isEmpty={!reports.length}
          empty="No reports. The commons is quiet."
        >
          {[...reports]
            .sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""))
            .map((report) => (
              <tr key={report.id}>
                <Td>
                  <p className="font-bold text-forest-dark">
                    {report.targetType} · {report.targetId.slice(0, 12)}
                  </p>
                  <p className="max-w-[16rem] truncate font-mono text-[10px] text-gray-500">
                    {report.detail || "No detail supplied"}
                  </p>
                </Td>
                <Td>{report.reason}</Td>
                <Td>{report.reporterName || "Anonymous"}</Td>
                <Td className="font-mono text-[10px]">{formatDateTime(report.createdAt)}</Td>
                <Td>
                  <Badge tone={report.status === "open" ? "red" : report.status === "resolved" ? "forest" : "gray"}>
                    {report.status}
                  </Badge>
                </Td>
                <Td>
                  <RowActions>
                    {report.status === "open" ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setReportStatus(report, "resolved")}
                          className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-2 py-1 font-mono text-[10px] font-bold text-emerald-800 hover:bg-emerald-100"
                        >
                          <ShieldCheck size={10} aria-hidden="true" />
                          Resolve
                        </button>
                        <button
                          type="button"
                          onClick={() => setReportStatus(report, "dismissed")}
                          className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                        >
                          Dismiss
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setReportStatus(report, "open")}
                        className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                      >
                        Reopen
                      </button>
                    )}
                  </RowActions>
                </Td>
              </tr>
            ))}
        </TableShell>
      </Panel>

      {!threads.length ? (
        <div className="mb-5">
          <Notice tone="info">
            No threads yet. Community posts appear here as soon as a member
            starts one from the Hub.
          </Notice>
        </div>
      ) : null}

      <Panel
        title="Threads"
        description={`${visibleThreads.length} shown`}
        actions={
          <select
            aria-label="Filter threads"
            value={filter}
            onChange={(event) => setFilter(event.target.value as typeof filter)}
            className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800"
          >
            <option value="all">All threads</option>
            <option value="visible">Visible only</option>
            <option value="hidden">Hidden only</option>
          </select>
        }
      >
        <TableShell
          headers={["Thread", "Tag", "Author", "Flags", ""]}
          isEmpty={!visibleThreads.length}
          empty="No threads match this filter."
        >
          {visibleThreads.map((thread) => (
            <tr key={thread.id} className={thread.hidden ? "bg-red-50/50" : undefined}>
              <Td>
                <p className="max-w-[20rem] truncate font-bold text-forest-dark">
                  {thread.title}
                </p>
                <p className="font-mono text-[10px] text-gray-500">
                  {thread.reactions} reactions · {thread.commentCount} comments ·{" "}
                  {formatDateTime(thread.createdAt)}
                </p>
              </Td>
              <Td>
                <Badge tone={thread.tag === "announcement" ? "amber" : "gray"}>
                  {thread.tag}
                </Badge>
              </Td>
              <Td>{thread.authorName}</Td>
              <Td>
                <div className="flex flex-wrap gap-1">
                  {thread.pinned ? <Badge tone="forest">pinned</Badge> : null}
                  {thread.locked ? <Badge tone="blue">locked</Badge> : null}
                  {thread.hidden ? <Badge tone="red">hidden</Badge> : null}
                </div>
              </Td>
              <Td>
                <RowActions>
                  <button
                    type="button"
                    onClick={() =>
                      patchThread(thread, { pinned: !thread.pinned }, `${thread.pinned ? "Unpinned" : "Pinned"} ${thread.title}`)
                    }
                    aria-label={thread.pinned ? "Unpin thread" : "Pin thread"}
                    className="grid h-6 w-6 place-items-center rounded-md border border-forest-base/30 bg-white text-forest-800 hover:bg-sand-100"
                  >
                    <Pin size={11} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      patchThread(thread, { hidden: !thread.hidden }, `${thread.hidden ? "Restored" : "Hid"} ${thread.title}`)
                    }
                    aria-label={thread.hidden ? "Restore thread" : "Hide thread"}
                    className="grid h-6 w-6 place-items-center rounded-md border border-forest-base/30 bg-white text-forest-800 hover:bg-sand-100"
                  >
                    {thread.hidden ? <Eye size={11} /> : <EyeOff size={11} />}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      patchThread(thread, { locked: !thread.locked }, `${thread.locked ? "Unlocked" : "Locked"} ${thread.title}`)
                    }
                    aria-label={thread.locked ? "Unlock thread" : "Lock thread"}
                    className="grid h-6 w-6 place-items-center rounded-md border border-forest-base/30 bg-white text-forest-800 hover:bg-sand-100"
                  >
                    {thread.locked ? <Unlock size={11} /> : <Lock size={11} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeThread(thread)}
                    aria-label={`Delete ${thread.title}`}
                    className="grid h-6 w-6 place-items-center rounded-md border border-red-300 bg-red-50 text-red-700 hover:bg-red-100"
                  >
                    <Trash2 size={11} />
                  </button>
                </RowActions>
              </Td>
            </tr>
          ))}
        </TableShell>
      </Panel>
    </div>
  );
}
