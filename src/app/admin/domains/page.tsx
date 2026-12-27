"use client";

import { useState } from "react";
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
import { slug } from "@/lib/format";
import type { Domain } from "@/lib/types";

const EMPTY: Domain = {
  id: "",
  name: "",
  focus: "",
  description: "",
  lead: "",
  active: true,
  order: 0,
};

export default function AdminDomainsPage() {
  const { profile } = useAuth();
  const { toast } = useToast();
  const { rows } = useCollection<Domain>("domains");
  const [draft, setDraft] = useState<Domain | null>(null);

  const domains = [...rows].sort((a, b) => a.order - b.order);

  async function save() {
    if (!profile || !draft) return;
    if (!draft.name.trim()) {
      toast({ title: "Name the domain first", tone: "error" });
      return;
    }
    const id = draft.id || slug(draft.name);
    try {
      await getStore().put("domains", id, {
        name: draft.name,
        focus: draft.focus,
        description: draft.description,
        lead: draft.lead,
        active: draft.active,
        order: Number(draft.order) || 0,
      });
      await logAudit(profile, "domains:write", `domains/${id}`, `Saved domain ${draft.name}`);
      setDraft(null);
      toast({ title: "Domain saved" });
    } catch (error) {
      toast({ title: "Save failed", description: String(error), tone: "error" });
    }
  }

  async function toggle(domain: Domain) {
    if (!profile) return;
    await getStore().patch("domains", domain.id, { active: !domain.active });
    await logAudit(
      profile,
      "domains:write",
      `domains/${domain.id}`,
      `${domain.active ? "Paused" : "Activated"} ${domain.name}`,
    );
  }

  async function remove(domain: Domain) {
    if (!profile) return;
    if (!window.confirm(`Delete the ${domain.name} domain? Events already tagged with it are untouched.`)) return;
    await getStore().remove("domains", domain.id);
    await logAudit(profile, "domains:write", `domains/${domain.id}`, `Deleted ${domain.name}`);
    toast({ title: "Domain deleted", tone: "info" });
  }

  return (
    <div>
      <AdminPageHeader
        eyebrow="The Arena • Division 2.4"
        title="Activity domains"
        description="The student-run communities that host events and collect points. Moderators are scoped to these names."
        actions={
          <button
            type="button"
            onClick={() =>
              setDraft({ ...EMPTY, order: domains.length + 1 })
            }
            className="btn border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm hover:bg-forest-900"
          >
            <Plus size={14} aria-hidden="true" />
            Add domain
          </button>
        }
      />

      {!domains.length ? (
        <div className="mb-5">
          <Notice tone="warn">
            No domains yet. Add one — events, results and moderator scopes all
            refer to this list.
          </Notice>
        </div>
      ) : null}

      <Panel title="Domain register" description={`${domains.filter((row) => row.active).length} active of ${domains.length}`}>
        <TableShell
          headers={["Order", "Domain", "Focus", "Lead", "Status", ""]}
          isEmpty={!domains.length}
          empty="No domains recorded."
        >
          {domains.map((domain) => (
            <tr key={domain.id}>
              <Td className="font-mono text-[10px] text-gray-500">
                {String(domain.order).padStart(2, "0")}
              </Td>
              <Td className="font-bold text-forest-dark">{domain.name}</Td>
              <Td>{domain.focus}</Td>
              <Td>{domain.lead || "—"}</Td>
              <Td>
                <Badge tone={domain.active ? "forest" : "gray"}>
                  {domain.active ? "active" : "paused"}
                </Badge>
              </Td>
              <Td>
                <RowActions>
                  <button
                    type="button"
                    onClick={() => setDraft(domain)}
                    className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => toggle(domain)}
                    className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                  >
                    {domain.active ? "Pause" : "Activate"}
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(domain)}
                    aria-label={`Delete ${domain.name}`}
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
        title={draft?.id ? "Edit domain" : "Add domain"}
        description="Domains appear on the Arena page and in moderator scope pickers."
        eyebrow="Domain register"
      >
        {draft ? (
          <div className="space-y-3">
            <Field label="Name">
              <input
                className="field"
                value={draft.name}
                placeholder="Geek Squad"
                onChange={(event) => setDraft({ ...draft, name: event.target.value })}
              />
            </Field>
            <Field label="Focus">
              <input
                className="field"
                value={draft.focus}
                placeholder="Coding, hackathons, robotics"
                onChange={(event) => setDraft({ ...draft, focus: event.target.value })}
              />
            </Field>
            <Field label="Description">
              <textarea
                className="field min-h-20"
                value={draft.description}
                onChange={(event) =>
                  setDraft({ ...draft, description: event.target.value })
                }
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Lead">
                <input
                  className="field"
                  value={draft.lead}
                  onChange={(event) => setDraft({ ...draft, lead: event.target.value })}
                />
              </Field>
              <Field label="Order">
                <input
                  className="field"
                  type="number"
                  value={draft.order}
                  onChange={(event) =>
                    setDraft({ ...draft, order: Number(event.target.value) })
                  }
                />
              </Field>
            </div>
            <label className="flex items-center gap-2 font-mono text-[11px] font-semibold text-forest-dark">
              <input
                type="checkbox"
                checked={draft.active}
                onChange={(event) => setDraft({ ...draft, active: event.target.checked })}
                className="h-4 w-4 accent-forest-700"
              />
              Active this term
            </label>
            <button
              type="button"
              onClick={save}
              className="btn w-full border-forest-dark bg-forest-base px-4 py-2.5 text-sm text-sand-50 shadow-tactile-sm"
            >
              Save domain
            </button>
          </div>
        ) : null}
      </Dialog>
    </div>
  );
}
