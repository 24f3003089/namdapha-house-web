"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  AdminPageHeader,
  Badge,
  Field,
  Notice,
  Panel,
  RowActions,
  TableShell,
  Td,
} from "@/components/admin/AdminUI";
import { Dialog } from "@/components/ui/Dialog";
import { useToast } from "@/components/ui/Toast";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useCollection } from "@/lib/data/hooks";
import { getStore } from "@/lib/data/store";
import { logAudit } from "@/lib/data/audit";
import { canAccessDomain, isAdmin, visibleDomains } from "@/lib/roles";
import { formatDate, slug } from "@/lib/format";
import { DOMAINS } from "@/content/site";
import type { ArenaEvent, Domain, Student, Winner } from "@/lib/types";

const EMPTY: Winner = {
  id: "",
  eventId: "",
  eventTitle: "",
  studentName: "",
  roll: "",
  domain: "",
  position: "1st",
  points: 100,
  published: true,
  createdAt: "",
};

const POSITIONS = ["1st", "2nd", "3rd", "Winner", "Runner-up", "Special mention"];

export default function AdminWinnersPage() {
  const { profile } = useAuth();
  const { toast } = useToast();
  const { rows } = useCollection<Winner>("winners");
  const { rows: events } = useCollection<ArenaEvent>("events");
  const { rows: students } = useCollection<Student>("students");
  const { rows: domainRows } = useCollection<Domain>("domains");
  const [draft, setDraft] = useState<Winner | null>(null);

  const domainNames = useMemo(() => {
    const names = domainRows.length
      ? domainRows.map((row) => row.name)
      : DOMAINS.map((row) => row.name);
    return visibleDomains(profile, names);
  }, [domainRows, profile]);

  const winners = useMemo(() => {
    const scoped = isAdmin(profile?.role)
      ? rows
      : rows.filter((row) => canAccessDomain(profile, row.domain));
    return [...scoped].sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));
  }, [rows, profile]);

  function pickStudent(roll: string) {
    const student = students.find((row) => row.roll === roll);
    if (!draft) return;
    setDraft({
      ...draft,
      roll,
      studentName: student?.name ?? draft.studentName,
      domain: student?.domain ?? draft.domain,
    });
  }

  async function save() {
    if (!profile || !draft) return;
    if (!draft.studentName.trim() || !draft.roll.trim()) {
      toast({ title: "Name and roll number are required", tone: "error" });
      return;
    }
    if (!draft.domain || !canAccessDomain(profile, draft.domain)) {
      toast({ title: "Pick a domain you manage", tone: "error" });
      return;
    }
    const id =
      draft.id ||
      `win-${slug(draft.eventTitle || "event").slice(0, 30)}-${draft.roll}-${Date.now().toString(36).slice(-3)}`;
    try {
      await getStore().put("winners", id, {
        eventId: draft.eventId,
        eventTitle: draft.eventTitle,
        studentName: draft.studentName,
        roll: draft.roll,
        domain: draft.domain,
        position: draft.position,
        points: Number(draft.points) || 0,
        published: draft.published,
        createdAt: draft.createdAt || new Date().toISOString(),
      });
      await logAudit(
        profile,
        "winners:write",
        `winners/${id}`,
        `${draft.studentName} · ${draft.position} · ${draft.eventTitle}`,
      );
      setDraft(null);
      toast({ title: "Result saved" });
    } catch (error) {
      toast({ title: "Save failed", description: String(error), tone: "error" });
    }
  }

  async function togglePublish(winner: Winner) {
    if (!profile || !canAccessDomain(profile, winner.domain)) return;
    await getStore().patch("winners", winner.id, { published: !winner.published });
    await logAudit(
      profile,
      "winners:write",
      `winners/${winner.id}`,
      `${winner.published ? "Unpublished" : "Published"} ${winner.studentName}`,
    );
  }

  async function remove(winner: Winner) {
    if (!profile || !canAccessDomain(profile, winner.domain)) return;
    if (!window.confirm(`Delete ${winner.studentName}'s ${winner.position} result?`)) return;
    await getStore().remove("winners", winner.id);
    await logAudit(profile, "winners:write", `winners/${winner.id}`, `Deleted ${winner.studentName}`);
    toast({ title: "Result deleted", tone: "info" });
  }

  return (
    <div>
      <AdminPageHeader
        eyebrow="The Arena • Results"
        title="Event results"
        description="Record who placed where. Published results feed the winners wall, certificates and the email drafter."
        actions={
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...EMPTY,
                domain: domainNames[0] ?? "",
                eventTitle: events[0]?.title ?? "",
                eventId: events[0]?.id ?? "",
                createdAt: new Date().toISOString(),
              })
            }
            className="btn border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm hover:bg-forest-900"
          >
            <Plus size={14} aria-hidden="true" />
            Add result
          </button>
        }
      />

      {!winners.length ? (
        <div className="mb-5">
          <Notice tone="info">
            No results recorded yet. Add the podium after an event closes, then
            issue certificates from the Certificates page.
          </Notice>
        </div>
      ) : null}

      <Panel title="Results register" description={`${winners.filter((row) => row.published).length} published`}>
        <TableShell
          headers={["Student", "Event", "Domain", "Position", "Points", "Published", ""]}
          isEmpty={!winners.length}
          empty="No results yet."
        >
          {winners.map((winner) => (
            <tr key={winner.id}>
              <Td>
                <p className="font-bold text-forest-dark">{winner.studentName}</p>
                <p className="font-mono text-[10px] text-gray-500">{winner.roll}</p>
              </Td>
              <Td>
                <p>{winner.eventTitle}</p>
                <p className="font-mono text-[10px] text-gray-500">
                  {formatDate(winner.createdAt)}
                </p>
              </Td>
              <Td>{winner.domain}</Td>
              <Td>
                <Badge tone={winner.position === "1st" ? "amber" : "gray"}>
                  {winner.position}
                </Badge>
              </Td>
              <Td className="font-mono font-bold">{winner.points}</Td>
              <Td>
                <Badge tone={winner.published ? "forest" : "gray"}>
                  {winner.published ? "live" : "draft"}
                </Badge>
              </Td>
              <Td>
                <RowActions>
                  <button
                    type="button"
                    onClick={() => setDraft(winner)}
                    className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => togglePublish(winner)}
                    className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                  >
                    {winner.published ? "Unpublish" : "Publish"}
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(winner)}
                    aria-label={`Delete result for ${winner.studentName}`}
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

      <Dialog
        open={Boolean(draft)}
        onClose={() => setDraft(null)}
        title={draft?.id ? "Edit result" : "Add result"}
        description="Points recorded here are separate from verified activity records."
        eyebrow="Results editor"
      >
        {draft ? (
          <div className="space-y-3">
            <Field label="Event">
              <select
                className="field"
                value={draft.eventId}
                onChange={(event) => {
                  const chosen = events.find((row) => row.id === event.target.value);
                  setDraft({
                    ...draft,
                    eventId: event.target.value,
                    eventTitle: chosen?.title ?? draft.eventTitle,
                  });
                }}
              >
                <option value="">Custom / past event…</option>
                {events.map((event) => (
                  <option key={event.id} value={event.id}>
                    {event.title}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Event title" hint="Used when the event is not in the calendar">
              <input
                className="field"
                value={draft.eventTitle}
                onChange={(event) =>
                  setDraft({ ...draft, eventTitle: event.target.value })
                }
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Roll number">
                <input
                  className="field"
                  value={draft.roll}
                  list="registry-rolls"
                  onChange={(event) => pickStudent(event.target.value)}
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
            <datalist id="registry-rolls">
              {students.map((student) => (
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
              <Field label="Position">
                <select
                  className="field"
                  value={draft.position}
                  onChange={(event) =>
                    setDraft({ ...draft, position: event.target.value })
                  }
                >
                  {POSITIONS.map((position) => (
                    <option key={position} value={position}>
                      {position}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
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
            <label className="flex items-center gap-2 font-mono text-[11px] font-semibold text-forest-dark">
              <input
                type="checkbox"
                checked={draft.published}
                onChange={(event) =>
                  setDraft({ ...draft, published: event.target.checked })
                }
                className="h-4 w-4 accent-forest-700"
              />
              Publish this result
            </label>
            <button
              type="button"
              onClick={save}
              className="btn w-full border-forest-dark bg-forest-base px-4 py-2.5 text-sm text-sand-50 shadow-tactile-sm"
            >
              Save result
            </button>
          </div>
        ) : null}
      </Dialog>
    </div>
  );
}
