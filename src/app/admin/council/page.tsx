"use client";

import { useMemo, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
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
import { slug } from "@/lib/format";
import type { CouncilMember, CouncilYear } from "@/lib/types";

const ACCENTS: CouncilMember["accent"][] = ["forest", "amber", "emerald"];

const EMPTY_YEAR: CouncilYear = {
  id: "",
  label: "",
  year: new Date().getFullYear(),
  current: false,
  note: "",
  order: 1,
};

const EMPTY_MEMBER: CouncilMember = {
  id: "",
  yearId: "",
  name: "",
  role: "",
  tag: "Council",
  roll: "",
  quote: "",
  photoUrl: "",
  accent: "forest",
  order: 0,
};

export default function AdminCouncilPage() {
  const { profile } = useAuth();
  const { toast } = useToast();
  const { rows: years } = useCollection<CouncilYear>("councilYears");
  const { rows: members } = useCollection<CouncilMember>("councilMembers");

  const sortedYears = useMemo(
    () => [...years].sort((a, b) => b.year - a.year),
    [years],
  );
  const [yearId, setYearId] = useState<string>("");
  const activeYearId = yearId || sortedYears[0]?.id || "";

  const [yearDraft, setYearDraft] = useState<CouncilYear | null>(null);
  const [memberDraft, setMemberDraft] = useState<CouncilMember | null>(null);

  const yearMembers = members
    .filter((member) => member.yearId === activeYearId)
    .sort((a, b) => a.order - b.order);

  async function saveYear() {
    if (!profile || !yearDraft) return;
    const id = yearDraft.id || `year-${yearDraft.year}-${Date.now().toString(36)}`;
    try {
      await getStore().put("councilYears", id, {
        label: yearDraft.label || String(yearDraft.year),
        year: Number(yearDraft.year) || new Date().getFullYear(),
        current: Boolean(yearDraft.current),
        note: yearDraft.note,
        order: Number(yearDraft.order) || 1,
      });
      if (yearDraft.current) {
        for (const year of years) {
          if (year.id !== id && year.current) {
            await getStore().patch("councilYears", year.id, { current: false });
          }
        }
      }
      await logAudit(profile, "council:write", `councilYears/${id}`, `Saved council year ${yearDraft.label}`);
      setYearDraft(null);
      setYearId(id);
      toast({ title: "Council year saved" });
    } catch (error) {
      toast({ title: "Save failed", description: String(error), tone: "error" });
    }
  }

  async function saveMember() {
    if (!profile || !memberDraft) return;
    const id =
      memberDraft.id ||
      `cm-${activeYearId}-${slug(memberDraft.name || "member")}-${Date.now().toString(36).slice(-4)}`;
    try {
      await getStore().put("councilMembers", id, {
        yearId: activeYearId,
        name: memberDraft.name,
        role: memberDraft.role,
        tag: memberDraft.tag,
        roll: memberDraft.roll,
        quote: memberDraft.quote,
        photoUrl: memberDraft.photoUrl,
        accent: memberDraft.accent,
        order: Number(memberDraft.order) || 0,
      });
      await logAudit(profile, "council:write", `councilMembers/${id}`, `Saved ${memberDraft.name} (${activeYearId})`);
      setMemberDraft(null);
      toast({ title: "Council member saved" });
    } catch (error) {
      toast({ title: "Save failed", description: String(error), tone: "error" });
    }
  }

  async function removeMember(member: CouncilMember) {
    if (!profile) return;
    if (!window.confirm(`Remove ${member.name} from the ${activeYearId} council?`)) return;
    await getStore().remove("councilMembers", member.id);
    await logAudit(profile, "council:write", `councilMembers/${member.id}`, `Removed ${member.name}`);
    toast({ title: "Member removed", tone: "info" });
  }

  return (
    <div>
      <AdminPageHeader
        eyebrow="The Legacy • Division 2.3"
        title="Council & legacy"
        description="Build the council year by year. The Legacy page renders these records as a timeline, so old councils stay readable instead of disappearing."
        actions={
          <>
            <button
              type="button"
              onClick={() => setYearDraft({ ...EMPTY_YEAR, order: sortedYears.length + 1 })}
              className="btn border-forest-base bg-white px-4 py-2.5 text-xs text-forest-dark shadow-tactile-sm hover:bg-sand-100"
            >
              <Plus size={14} aria-hidden="true" />
              Add year
            </button>
            <button
              type="button"
              onClick={() => setMemberDraft({ ...EMPTY_MEMBER, yearId: activeYearId })}
              disabled={!activeYearId}
              className="btn border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm hover:bg-forest-900"
            >
              <Plus size={14} aria-hidden="true" />
              Add member
            </button>
          </>
        }
      />

      {!years.length ? (
        <div className="mb-5">
          <Notice tone="warn">
            No council years yet. Add the first year, then add its members.
          </Notice>
        </div>
      ) : null}

      <Panel title="Council years" description="Newest first on the public timeline">
        <div className="flex flex-wrap gap-2">
          {sortedYears.map((year) => {
            const active = year.id === activeYearId;
            return (
              <div
                key={year.id}
                className={`flex items-center gap-1 rounded-xl border-2 pl-3 pr-1 transition-colors ${
                  active
                    ? "border-forest-dark bg-forest-base text-sand-50 shadow-tactile-sm"
                    : "border-forest-base/25 bg-sand-50 text-forest-dark"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setYearId(year.id)}
                  aria-pressed={active}
                  className="flex items-center gap-2 py-2 text-left"
                >
                  <span className="font-mono text-xs font-bold">{year.label}</span>
                  {year.current ? (
                    <span className="rounded bg-ochre-400 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-forest-dark">
                      current
                    </span>
                  ) : null}
                </button>
                <button
                  type="button"
                  aria-label={`Edit council year ${year.label}`}
                  onClick={() => setYearDraft(year)}
                  className={`grid h-6 w-6 place-items-center rounded ${
                    active
                      ? "text-sand-300 hover:bg-forest-base hover:text-white"
                      : "text-gray-400 hover:bg-sand-100 hover:text-forest-dark"
                  }`}
                >
                  <Pencil size={11} />
                </button>
              </div>
            );
          })}
        </div>
      </Panel>

      <Panel
        title={`Members — ${sortedYears.find((year) => year.id === activeYearId)?.label ?? "select a year"}`}
        description="Shown on the House council tabs and the Legacy timeline"
        className="mt-6"
      >
        <TableShell
          headers={["Order", "Name", "Role", "Tag", "Roll", "Accent", ""]}
          isEmpty={!yearMembers.length}
          empty="No members recorded for this year."
        >
          {yearMembers.map((member) => (
            <tr key={member.id}>
              <Td className="font-mono text-[10px] text-gray-500">
                {String(member.order).padStart(2, "0")}
              </Td>
              <Td className="font-bold text-forest-dark">{member.name}</Td>
              <Td>{member.role}</Td>
              <Td>
                <Badge tone={member.accent === "amber" ? "amber" : member.accent === "emerald" ? "forest" : "gray"}>
                  {member.tag}
                </Badge>
              </Td>
              <Td className="font-mono text-[10px]">{member.roll}</Td>
              <Td className="font-mono text-[10px]">{member.accent}</Td>
              <Td>
                <RowActions>
                  <button
                    type="button"
                    onClick={() => setMemberDraft(member)}
                    className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => removeMember(member)}
                    className="grid h-6 w-6 place-items-center rounded-md border border-red-300 bg-red-50 text-red-700 hover:bg-red-100"
                    aria-label={`Remove ${member.name}`}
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
        open={Boolean(yearDraft)}
        onClose={() => setYearDraft(null)}
        title={yearDraft?.id ? "Edit council year" : "Add council year"}
        description="The label appears on the Legacy timeline."
        eyebrow="Council settings"
      >
        {yearDraft ? (
          <div className="space-y-3">
            <Field label="Label">
              <input
                className="field"
                value={yearDraft.label}
                placeholder="2026–27"
                onChange={(event) =>
                  setYearDraft({ ...yearDraft, label: event.target.value })
                }
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Year">
                <input
                  className="field"
                  type="number"
                  value={yearDraft.year}
                  onChange={(event) =>
                    setYearDraft({ ...yearDraft, year: Number(event.target.value) })
                  }
                />
              </Field>
              <Field label="Order">
                <input
                  className="field"
                  type="number"
                  value={yearDraft.order}
                  onChange={(event) =>
                    setYearDraft({ ...yearDraft, order: Number(event.target.value) })
                  }
                />
              </Field>
            </div>
            <Field label="Note">
              <input
                className="field"
                value={yearDraft.note}
                placeholder="Sitting council / Archive / Founders"
                onChange={(event) =>
                  setYearDraft({ ...yearDraft, note: event.target.value })
                }
              />
            </Field>
            <label className="flex items-center gap-2 font-mono text-[11px] font-semibold text-forest-dark">
              <input
                type="checkbox"
                checked={yearDraft.current}
                onChange={(event) =>
                  setYearDraft({ ...yearDraft, current: event.target.checked })
                }
                className="h-4 w-4 accent-forest-700"
              />
              This is the sitting council
            </label>
            <button
              type="button"
              onClick={saveYear}
              className="btn w-full border-forest-dark bg-forest-base px-4 py-2.5 text-sm text-sand-50 shadow-tactile-sm"
            >
              Save year
            </button>
          </div>
        ) : null}
      </Dialog>

      <Dialog
        open={Boolean(memberDraft)}
        onClose={() => setMemberDraft(null)}
        title={memberDraft?.id ? "Edit council member" : "Add council member"}
        description={`Adding to ${sortedYears.find((year) => year.id === activeYearId)?.label ?? "the selected year"}.`}
        eyebrow="Council roster"
      >
        {memberDraft ? (
          <div className="space-y-3">
            <Field label="Name">
              <input
                className="field"
                value={memberDraft.name}
                onChange={(event) =>
                  setMemberDraft({ ...memberDraft, name: event.target.value })
                }
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Role">
                <input
                  className="field"
                  value={memberDraft.role}
                  placeholder="House Secretary"
                  onChange={(event) =>
                    setMemberDraft({ ...memberDraft, role: event.target.value })
                  }
                />
              </Field>
              <Field label="Tag">
                <input
                  className="field"
                  value={memberDraft.tag}
                  placeholder="Governance"
                  onChange={(event) =>
                    setMemberDraft({ ...memberDraft, tag: event.target.value })
                  }
                />
              </Field>
              <Field label="Roll number">
                <input
                  className="field"
                  value={memberDraft.roll}
                  onChange={(event) =>
                    setMemberDraft({ ...memberDraft, roll: event.target.value })
                  }
                />
              </Field>
              <Field label="Order">
                <input
                  className="field"
                  type="number"
                  value={memberDraft.order}
                  onChange={(event) =>
                    setMemberDraft({ ...memberDraft, order: Number(event.target.value) })
                  }
                />
              </Field>
            </div>
            <Field label="Quote" hint="One line in the member's voice">
              <textarea
                className="field min-h-20"
                value={memberDraft.quote}
                onChange={(event) =>
                  setMemberDraft({ ...memberDraft, quote: event.target.value })
                }
              />
            </Field>
            <Field label="Photo URL" hint="Optional. Leave empty to show initials.">
              <input
                className="field"
                value={memberDraft.photoUrl}
                onChange={(event) =>
                  setMemberDraft({ ...memberDraft, photoUrl: event.target.value })
                }
              />
            </Field>
            <Field label="Accent">
              <select
                className="field"
                value={memberDraft.accent}
                onChange={(event) =>
                  setMemberDraft({
                    ...memberDraft,
                    accent: event.target.value as CouncilMember["accent"],
                  })
                }
              >
                {ACCENTS.map((accent) => (
                  <option key={accent} value={accent}>
                    {accent}
                  </option>
                ))}
              </select>
            </Field>
            <button
              type="button"
              onClick={saveMember}
              className="btn w-full border-forest-dark bg-forest-base px-4 py-2.5 text-sm text-sand-50 shadow-tactile-sm"
            >
              Save member
            </button>
          </div>
        ) : null}
      </Dialog>
    </div>
  );
}
