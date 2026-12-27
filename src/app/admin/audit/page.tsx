"use client";

import { useMemo, useState } from "react";
import { Download, Search } from "lucide-react";
import {
  AdminPageHeader,
  Badge,
  Notice,
  Panel,
  TableShell,
  Td,
} from "@/components/admin/AdminUI";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useCollection } from "@/lib/data/hooks";
import { can } from "@/lib/roles";
import { downloadText, formatDateTime } from "@/lib/format";
import type { AuditLog } from "@/lib/types";

export default function AdminAuditPage() {
  const { profile } = useAuth();
  const { rows } = useCollection<AuditLog>("auditLogs");
  const [query, setQuery] = useState("");
  const [action, setAction] = useState("all");

  const actions = useMemo(
    () => Array.from(new Set(rows.map((row) => row.action))).sort(),
    [rows],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return [...rows]
      .filter((row) => action === "all" || row.action === action)
      .filter(
        (row) =>
          !needle ||
          row.actorName.toLowerCase().includes(needle) ||
          row.action.toLowerCase().includes(needle) ||
          row.target.toLowerCase().includes(needle) ||
          row.detail.toLowerCase().includes(needle),
      )
      .sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));
  }, [rows, query, action]);

  function exportCsv() {
    const header = "createdAt,actor,role,action,target,detail";
    const lines = filtered.map((row) =>
      [row.createdAt, row.actorName, row.actorRole, row.action, row.target, row.detail]
        .map((value) => `"${String(value).replace(/"/g, '""')}"`)
        .join(","),
    );
    downloadText(
      `namdapha-audit-${new Date().toISOString().slice(0, 10)}.csv`,
      [header, ...lines].join("\n"),
      "text/csv",
    );
  }

  if (!can(profile, "audit:read")) {
    return (
      <div>
        <AdminPageHeader
          eyebrow="Operations • Audit"
          title="Audit log"
          description="Every change made through the dashboard is recorded here."
        />
        <Notice tone="warn">
          Your role does not include audit access. Ask a Super Admin if you need
          it.
        </Notice>
      </div>
    );
  }

  return (
    <div>
      <AdminPageHeader
        eyebrow="Operations • Audit"
        title="Audit log"
        description="An append-only trail of dashboard writes: who acted, what changed, and when. Export it for handover."
        actions={
          <button
            type="button"
            onClick={exportCsv}
            disabled={!filtered.length}
            className="btn border-forest-base bg-white px-4 py-2.5 text-xs text-forest-dark shadow-tactile-sm hover:bg-sand-100 disabled:opacity-50"
          >
            <Download size={14} aria-hidden="true" />
            Export CSV
          </button>
        }
      />

      <Panel
        title={`${filtered.length} entr${filtered.length === 1 ? "y" : "ies"}`}
        description="Newest first"
        actions={
          <select
            aria-label="Filter by action"
            value={action}
            onChange={(event) => setAction(event.target.value)}
            className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800"
          >
            <option value="all">All actions</option>
            {actions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        }
      >
        <div className="relative mb-3">
          <label htmlFor="audit-search" className="sr-only">
            Search the audit log
          </label>
          <Search
            size={14}
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            id="audit-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search actor, target or detail"
            className="field pl-8"
          />
        </div>

        <TableShell
          headers={["When", "Actor", "Action", "Target", "Detail"]}
          isEmpty={!filtered.length}
          empty="No audit entries match. Admin saves will appear here."
        >
          {filtered.map((row) => (
            <tr key={row.id}>
              <Td className="whitespace-nowrap font-mono text-[10px]">
                {formatDateTime(row.createdAt)}
              </Td>
              <Td>
                <p className="font-bold text-forest-dark">{row.actorName}</p>
                <p className="font-mono text-[9px] text-gray-500">{row.actorRole}</p>
              </Td>
              <Td>
                <Badge tone="forest">{row.action}</Badge>
              </Td>
              <Td className="max-w-[14rem] truncate font-mono text-[10px]">
                {row.target}
              </Td>
              <Td className="max-w-[20rem] text-[11px] text-gray-600">
                {row.detail || "—"}
              </Td>
            </tr>
          ))}
        </TableShell>
      </Panel>
    </div>
  );
}
