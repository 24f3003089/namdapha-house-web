"use client";

import { useMemo, useState, type ChangeEvent } from "react";
import { Check, Download, Plus, Trash2, Upload, X } from "lucide-react";
import {
  AdminPageHeader,
  Badge,
  Field,
  Panel,
  RowActions,
  StatCard,
  TableShell,
  Td,
} from "@/components/admin/AdminUI";
import { Dialog } from "@/components/ui/Dialog";
import { useToast } from "@/components/ui/Toast";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useCollection } from "@/lib/data/hooks";
import { getStore } from "@/lib/data/store";
import { logAudit } from "@/lib/data/audit";
import { buildLeaderboard } from "@/lib/leaderboard";
import {
  parseCsv,
  reportToCsv,
  validateActivityImport,
  type ImportReport,
} from "@/lib/csv";
import { canAccessDomain, isAdmin, visibleDomains } from "@/lib/roles";
import { downloadText, slug } from "@/lib/format";
import { DOMAINS } from "@/content/site";
import type {
  ActivityRecord,
  ActivityStatus,
  ArenaEvent,
  Domain,
  Student,
} from "@/lib/types";

const TEMPLATE = [
  "roll,name,domain,event,points",
  "23f2001844,Ayush Kumar Singh,Geek Squad,Prompt to Pixel,120",
  "23f3002910,Tanvi Rajesh,The Battleground,BGMI Erangel,90",
].join("\n");

const STATUS_TONE: Record<ActivityStatus, "forest" | "amber" | "red" | "gray"> = {
  verified: "forest",
  pending: "amber",
  rejected: "red",
  duplicate: "gray",
};

export default function AdminPointsPage() {
  const { profile } = useAuth();
  const { toast } = useToast();
  const { rows: students } = useCollection<Student>("students");
  const { rows: activities } = useCollection<ActivityRecord>("activities");
  const { rows: events } = useCollection<ArenaEvent>("events");
  const { rows: domainRows } = useCollection<Domain>("domains");

  const [report, setReport] = useState<ImportReport | null>(null);
  const [fileName, setFileName] = useState("");
  const [importPending, setImportPending] = useState(false);
  const [importing, setImporting] = useState(false);
  const [statusFilter, setStatusFilter] = useState<"all" | ActivityStatus>("all");
  const [domainFilter, setDomainFilter] = useState("all");
  const [draft, setDraft] = useState<ActivityRecord | null>(null);

  const domainNames = useMemo(() => {
    const names = domainRows.length
      ? domainRows.map((row) => row.name)
      : DOMAINS.map((row) => row.name);
    return visibleDomains(profile, names);
  }, [domainRows, profile]);

  const scopedActivities = useMemo(() => {
    const scoped = isAdmin(profile?.role)
      ? activities
      : activities.filter((row) => canAccessDomain(profile, row.domain));
    return [...scoped].sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));
  }, [activities, profile]);

  const scopedStudents = useMemo(
    () =>
      isAdmin(profile?.role)
        ? students
        : students.filter((row) => canAccessDomain(profile, row.domain)),
    [students, profile],
  );

  const standings = useMemo(
    () =>
      buildLeaderboard(
        scopedStudents,
        scopedActivities,
        domainFilter === "all" ? undefined : domainFilter,
      ),
    [scopedStudents, scopedActivities, domainFilter],
  );

  const pendingCount = scopedActivities.filter((row) => row.status === "pending").length;
  const verifiedCount = scopedActivities.filter((row) => row.status === "verified").length;
  const totalPoints = standings.reduce((sum, row) => sum + row.points, 0);

  const filtered = scopedActivities.filter((row) => {
    const statusOk = statusFilter === "all" || row.status === statusFilter;
    const domainOk = domainFilter === "all" || row.domain === domainFilter;
    return statusOk && domainOk;
  });

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const { rows } = parseCsv(text);
    if (!rows.length) {
      toast({
        title: "No rows found",
        description: "Check that the file has a header row: roll,name,domain,event,points.",
        tone: "error",
      });
      return;
    }
    const next = validateActivityImport(rows, scopedStudents, scopedActivities);
    setReport(next);
    setFileName(file.name);
    toast({
      title: `${next.valid.length} valid · ${next.duplicates.length} duplicate · ${next.invalid.length} invalid`,
      description: "Review the report before writing anything.",
      tone: next.invalid.length ? "info" : "success",
    });
  }

  async function commitImport() {
    if (!profile || !report) return;
    setImporting(true);
    try {
      let written = 0;
      for (const row of report.valid) {
        const id = `act-${row.roll}-${slug(row.event).slice(0, 24)}-${Date.now().toString(36).slice(-4)}-${written}`;
        await getStore().put("activities", id, {
          roll: row.roll,
          studentName: row.name,
          domain: row.domain,
          eventId:
            events.find((event) => event.title.toLowerCase() === row.event.toLowerCase())
              ?.id ?? "",
          eventTitle: row.event,
          points: row.points,
          status: importPending ? "pending" : "verified",
          source: "spreadsheet",
          note: `Imported from ${fileName} (line ${row.line})`,
          createdAt: new Date().toISOString(),
          verifiedBy: importPending ? "" : profile.name,
        });
        written += 1;
      }
      await logAudit(
        profile,
        "points:write",
        "activities",
        `Imported ${written} rows from ${fileName}; skipped ${report.invalid.length} invalid and ${report.duplicates.length} duplicates`,
      );
      toast({
        title: `${written} record${written === 1 ? "" : "s"} imported`,
        description: importPending
          ? "They are queued for verification."
          : "Verified points are live on the leaderboard.",
      });
      setReport(null);
      setFileName("");
    } catch (error) {
      toast({ title: "Import failed", description: String(error), tone: "error" });
    } finally {
      setImporting(false);
    }
  }

  async function setStatus(record: ActivityRecord, status: ActivityStatus) {
    if (!profile || !canAccessDomain(profile, record.domain)) return;
    await getStore().patch("activities", record.id, {
      status,
      verifiedBy: status === "verified" ? profile.name : "",
    });
    await logAudit(
      profile,
      "points:write",
      `activities/${record.id}`,
      `${record.roll} · ${record.eventTitle} → ${status}`,
    );
    toast({ title: `Record ${status}`, tone: status === "verified" ? "success" : "info" });
  }

  async function remove(record: ActivityRecord) {
    if (!profile || !canAccessDomain(profile, record.domain)) return;
    if (!window.confirm(`Delete ${record.points} points for ${record.studentName}?`)) return;
    await getStore().remove("activities", record.id);
    await logAudit(profile, "points:write", `activities/${record.id}`, `Deleted ${record.studentName}`);
    toast({ title: "Record deleted", tone: "info" });
  }

  async function saveManual() {
    if (!profile || !draft) return;
    if (!draft.roll.trim() || !draft.domain || !draft.points) {
      toast({ title: "Roll, domain and points are required", tone: "error" });
      return;
    }
    if (!canAccessDomain(profile, draft.domain)) {
      toast({ title: "Pick a domain you manage", tone: "error" });
      return;
    }
    const student = scopedStudents.find((row) => row.roll === draft.roll);
    const id = draft.id || `act-manual-${Date.now().toString(36)}`;
    await getStore().put("activities", id, {
      roll: draft.roll,
      studentName: draft.studentName || student?.name || draft.roll,
      domain: draft.domain,
      eventId: draft.eventId,
      eventTitle: draft.eventTitle || "Manual entry",
      points: Number(draft.points) || 0,
      status: draft.status,
      source: "manual",
      note: draft.note,
      createdAt: new Date().toISOString(),
      verifiedBy: draft.status === "verified" ? profile.name : "",
    });
    await logAudit(
      profile,
      "points:write",
      `activities/${id}`,
      `${draft.roll} · ${draft.eventTitle} · ${draft.points} points`,
    );
    setDraft(null);
    toast({ title: "Activity record saved" });
  }

  return (
    <div>
      <AdminPageHeader
        eyebrow="The Arena • Points"
        title="Points & leaderboard"
        description="The public standings are computed from this ledger. Only registry-approved students with verified records count — the same function powers every leaderboard on the site."
        actions={
          <>
            <button
              type="button"
              onClick={() => downloadText("activity-template.csv", TEMPLATE, "text/csv")}
              className="btn border-forest-base bg-white px-4 py-2.5 text-xs text-forest-dark shadow-tactile-sm hover:bg-sand-100"
            >
              <Download size={14} aria-hidden="true" />
              CSV template
            </button>
            <button
              type="button"
              onClick={() =>
                setDraft({
                  id: "",
                  roll: "",
                  studentName: "",
                  domain: domainNames[0] ?? "",
                  eventId: "",
                  eventTitle: "Manual entry",
                  points: 50,
                  status: "pending",
                  source: "manual",
                  note: "",
                  createdAt: "",
                  verifiedBy: "",
                })
              }
              className="btn border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm hover:bg-forest-900"
            >
              <Plus size={14} aria-hidden="true" />
              Add record
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Verified points" value={totalPoints} hint="Counted on the public board" />
        <StatCard label="Ranked members" value={standings.length} hint={`${scopedStudents.filter((row) => row.eligible).length} eligible in registry`} />
        <StatCard label="Verified records" value={verifiedCount} />
        <StatCard label="Awaiting review" value={pendingCount} tone={pendingCount ? "amber" : "sand"} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <Panel
          title="Spreadsheet import"
          description="Upload the activity sheet as CSV — nothing is written until the validation report is clean"
        >
          <div className="rounded-xl border-2 border-dashed border-forest-base/30 bg-sand-50 p-4">
            <label className="flex cursor-pointer flex-col items-center gap-2 text-center">
              <Upload size={20} className="text-forest-700" aria-hidden="true" />
              <span className="text-xs font-bold text-forest-dark">
                Choose a CSV file
              </span>
              <span className="font-mono text-[10px] text-gray-500">
                Columns: roll, name, domain, event, points
              </span>
              <input
                type="file"
                accept=".csv,text/csv"
                onChange={handleFile}
                className="mt-1 block w-full text-[11px] text-gray-600 file:mr-3 file:rounded-md file:border-2 file:border-forest-base file:bg-sand-100 file:px-3 file:py-1.5 file:font-mono file:text-[10px] file:font-bold file:text-forest-dark"
              />
            </label>
          </div>

          {report ? (
            <div className="mt-4">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Badge tone="forest">{report.valid.length} valid</Badge>
                <Badge tone="amber">{report.duplicates.length} duplicate</Badge>
                <Badge tone="red">{report.invalid.length} invalid</Badge>
                <span className="font-mono text-[10px] text-gray-500">
                  {fileName} · {report.total} rows
                </span>
              </div>

              <div className="max-h-56 overflow-y-auto rounded-lg border border-gray-200">
                <table className="w-full border-collapse text-left text-[11px]">
                  <thead className="sticky top-0 bg-sand-100">
                    <tr>
                      <th className="px-2 py-1.5 font-mono text-[9px] uppercase text-gray-600">Line</th>
                      <th className="px-2 py-1.5 font-mono text-[9px] uppercase text-gray-600">Roll</th>
                      <th className="px-2 py-1.5 font-mono text-[9px] uppercase text-gray-600">Domain</th>
                      <th className="px-2 py-1.5 font-mono text-[9px] uppercase text-gray-600">Status</th>
                      <th className="px-2 py-1.5 font-mono text-[9px] uppercase text-gray-600">Reason</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {[...report.valid, ...report.duplicates, ...report.invalid].map((row) => (
                      <tr key={`${row.line}-${row.roll}-${row.status}`}>
                        <td className="px-2 py-1.5 font-mono text-[10px] text-gray-500">{row.line}</td>
                        <td className="px-2 py-1.5 font-mono text-[10px]">{row.roll || "—"}</td>
                        <td className="px-2 py-1.5">{row.domain || "—"}</td>
                        <td className="px-2 py-1.5">
                          <Badge
                            tone={
                              row.status === "valid"
                                ? "forest"
                                : row.status === "duplicate"
                                  ? "amber"
                                  : "red"
                            }
                          >
                            {row.status}
                          </Badge>
                        </td>
                        <td className="px-2 py-1.5 text-gray-600">{row.reason || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <label className="mt-3 flex items-center gap-2 font-mono text-[11px] font-semibold text-forest-dark">
                <input
                  type="checkbox"
                  checked={importPending}
                  onChange={(event) => setImportPending(event.target.checked)}
                  className="h-4 w-4 accent-forest-700"
                />
                Queue as pending instead of auto-verifying
              </label>

              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={commitImport}
                  disabled={!report.valid.length || importing}
                  className="btn border-forest-dark bg-forest-base px-4 py-2 text-xs text-sand-50 shadow-tactile-sm hover:bg-forest-900"
                >
                  {importing ? "Importing…" : `Import ${report.valid.length} row${report.valid.length === 1 ? "" : "s"}`}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadText(
                      `import-report-${Date.now()}.csv`,
                      reportToCsv(report),
                      "text/csv",
                    )
                  }
                  className="btn border-forest-base bg-white px-4 py-2 text-xs text-forest-dark shadow-tactile-sm hover:bg-sand-100"
                >
                  <Download size={13} aria-hidden="true" />
                  Download report
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setReport(null);
                    setFileName("");
                  }}
                  className="btn border-forest-base bg-white px-3 py-2 text-xs text-forest-dark shadow-tactile-sm hover:bg-sand-100"
                >
                  Clear
                </button>
              </div>
            </div>
          ) : (
            <p className="mt-3 font-mono text-[10px] leading-relaxed text-gray-500">
              Invalid rolls, missing domains, non-numeric points and duplicate
              student/event/domain combinations are rejected with a reason per
              row. The report can be downloaded and shared with the domain lead.
            </p>
          )}
        </Panel>

        <Panel
          title="Leaderboard preview"
          description="Exactly what the Arena renders"
          actions={
            <select
              aria-label="Filter leaderboard by domain"
              value={domainFilter}
              onChange={(event) => setDomainFilter(event.target.value)}
              className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800"
            >
              <option value="all">All domains</option>
              {domainNames.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          }
        >
          {standings.length ? (
            <ol className="space-y-1.5">
              {standings.slice(0, 10).map((row) => (
                <li
                  key={row.roll}
                  className="flex items-center gap-3 rounded-lg border border-gray-200 bg-sand-50 px-2.5 py-1.5"
                >
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-forest-300 bg-forest-100 font-mono text-[10px] font-bold text-forest-800">
                    {String(row.rank).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-bold text-forest-dark">
                      {row.name}
                    </span>
                    <span className="block truncate font-mono text-[9px] text-gray-500">
                      {row.roll} · {row.domain}
                    </span>
                  </span>
                  <span className="font-mono text-xs font-bold text-forest-dark">
                    {row.points}
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="font-mono text-[11px] leading-relaxed text-gray-500">
              No verified points yet. Import the activity sheet or verify a
              pending record.
            </p>
          )}
        </Panel>
      </div>

      <Panel
        title="Activity ledger"
        description={`${filtered.length} record${filtered.length === 1 ? "" : "s"} in view`}
        className="mt-6"
        actions={
          <select
            aria-label="Filter records by status"
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value as "all" | ActivityStatus)
            }
            className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800"
          >
            <option value="all">All statuses</option>
            <option value="pending">Pending</option>
            <option value="verified">Verified</option>
            <option value="rejected">Rejected</option>
          </select>
        }
      >
        <TableShell
          headers={["Student", "Domain", "Activity", "Points", "Status", "Source", ""]}
          isEmpty={!filtered.length}
          empty="No activity records match this filter."
        >
          {filtered.map((record) => (
            <tr key={record.id}>
              <Td>
                <p className="font-bold text-forest-dark">{record.studentName}</p>
                <p className="font-mono text-[10px] text-gray-500">{record.roll}</p>
              </Td>
              <Td>{record.domain}</Td>
              <Td>
                <p>{record.eventTitle}</p>
                <p className="max-w-[14rem] truncate font-mono text-[9px] text-gray-500">
                  {record.note || "—"}
                </p>
              </Td>
              <Td className="font-mono font-bold">{record.points}</Td>
              <Td>
                <Badge tone={STATUS_TONE[record.status]}>{record.status}</Badge>
              </Td>
              <Td className="font-mono text-[10px]">{record.source}</Td>
              <Td>
                <RowActions>
                  {record.status !== "verified" ? (
                    <button
                      type="button"
                      onClick={() => setStatus(record, "verified")}
                      className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-2 py-1 font-mono text-[10px] font-bold text-emerald-800 hover:bg-emerald-100"
                    >
                      <Check size={10} aria-hidden="true" />
                      Verify
                    </button>
                  ) : null}
                  {record.status !== "rejected" ? (
                    <button
                      type="button"
                      onClick={() => setStatus(record, "rejected")}
                      className="inline-flex items-center gap-1 rounded-md border border-red-300 bg-red-50 px-2 py-1 font-mono text-[10px] font-bold text-red-800 hover:bg-red-100"
                    >
                      <X size={10} aria-hidden="true" />
                      Reject
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => remove(record)}
                    aria-label={`Delete record for ${record.studentName}`}
                    className="grid h-6 w-6 place-items-center rounded-md border border-red-300 bg-white text-red-700 hover:bg-red-50"
                  >
                    <Trash2 size={11} />
                  </button>
                </RowActions>
              </Td>
            </tr>
          ))}
        </TableShell>
      </Panel>

      <Dialog
        open={Boolean(draft)}
        onClose={() => setDraft(null)}
        title={draft?.id ? "Edit activity record" : "Add activity record"}
        description="Manual entries are useful for offline contributions and corrections."
        eyebrow="Points ledger"
      >
        {draft ? (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Roll number">
                <input
                  className="field"
                  list="points-rolls"
                  value={draft.roll}
                  onChange={(event) => {
                    const student = scopedStudents.find(
                      (row) => row.roll === event.target.value,
                    );
                    setDraft({
                      ...draft,
                      roll: event.target.value,
                      studentName: student?.name ?? draft.studentName,
                      domain: student?.domain ?? draft.domain,
                    });
                  }}
                />
              </Field>
              <Field label="Student name">
                <input
                  className="field"
                  value={draft.studentName}
                  onChange={(event) =>
                    setDraft({ ...draft, studentName: event.target.value })
                  }
                />
              </Field>
            </div>
            <datalist id="points-rolls">
              {scopedStudents.map((student) => (
                <option key={student.roll} value={student.roll}>
                  {student.name}
                </option>
              ))}
            </datalist>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Domain">
                <select
                  className="field"
                  value={draft.domain}
                  onChange={(event) =>
                    setDraft({ ...draft, domain: event.target.value })
                  }
                >
                  <option value="">Select…</option>
                  {domainNames.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Points">
                <input
                  className="field"
                  type="number"
                  min={0}
                  value={draft.points}
                  onChange={(event) =>
                    setDraft({ ...draft, points: Number(event.target.value) })
                  }
                />
              </Field>
            </div>
            <Field label="Activity / event">
              <input
                className="field"
                value={draft.eventTitle}
                onChange={(event) =>
                  setDraft({ ...draft, eventTitle: event.target.value })
                }
              />
            </Field>
            <Field label="Status">
              <select
                className="field"
                value={draft.status}
                onChange={(event) =>
                  setDraft({ ...draft, status: event.target.value as ActivityStatus })
                }
              >
                <option value="pending">Pending</option>
                <option value="verified">Verified</option>
                <option value="rejected">Rejected</option>
              </select>
            </Field>
            <Field label="Note">
              <input
                className="field"
                value={draft.note}
                onChange={(event) => setDraft({ ...draft, note: event.target.value })}
              />
            </Field>
            <button
              type="button"
              onClick={saveManual}
              className="btn w-full border-forest-dark bg-forest-base px-4 py-2.5 text-sm text-sand-50 shadow-tactile-sm"
            >
              Save record
            </button>
          </div>
        ) : null}
      </Dialog>
    </div>
  );
}
