"use client";

import { useState } from "react";
import { ExternalLink, Plus, Trash2 } from "lucide-react";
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
import { formatDate, slug } from "@/lib/format";
import type { Resource } from "@/lib/types";

const EMPTY: Resource = {
  id: "",
  title: "",
  kind: "PYQ bundle",
  course: "",
  url: "",
  size: "",
  visibility: "members",
  domain: "",
  createdAt: "",
};

const KINDS = [
  "PYQ bundle",
  "PYQ + solutions",
  "Cheat sheet",
  "Formula sheet",
  "Lecture notes",
  "Writing templates",
  "Slides",
  "Recording",
  "Link",
];

export default function AdminResourcesPage() {
  const { profile } = useAuth();
  const { toast } = useToast();
  const { rows } = useCollection<Resource>("resources");
  const [draft, setDraft] = useState<Resource | null>(null);

  const resources = [...rows].sort((a, b) =>
    (b.createdAt ?? "").localeCompare(a.createdAt ?? ""),
  );

  async function save() {
    if (!profile || !draft) return;
    if (!draft.title.trim()) {
      toast({ title: "Give the resource a title", tone: "error" });
      return;
    }
    const id = draft.id || `res-${slug(draft.title).slice(0, 40)}`;
    try {
      await getStore().put("resources", id, {
        title: draft.title,
        kind: draft.kind,
        course: draft.course,
        url: draft.url,
        size: draft.size,
        visibility: draft.visibility,
        domain: draft.domain,
        createdAt: draft.createdAt || new Date().toISOString(),
      });
      await logAudit(profile, "resources:write", `resources/${id}`, `Saved ${draft.title}`);
      setDraft(null);
      toast({ title: "Resource saved" });
    } catch (error) {
      toast({ title: "Save failed", description: String(error), tone: "error" });
    }
  }

  async function toggle(resource: Resource) {
    if (!profile) return;
    const visibility = resource.visibility === "public" ? "members" : "public";
    await getStore().patch("resources", resource.id, { visibility });
    await logAudit(profile, "resources:write", `resources/${resource.id}`, `${resource.title} → ${visibility}`);
  }

  async function remove(resource: Resource) {
    if (!profile) return;
    if (!window.confirm(`Remove "${resource.title}" from the library?`)) return;
    await getStore().remove("resources", resource.id);
    await logAudit(profile, "resources:write", `resources/${resource.id}`, `Deleted ${resource.title}`);
    toast({ title: "Resource removed", tone: "info" });
  }

  return (
    <div>
      <AdminPageHeader
        eyebrow="The Hub • Resource library"
        title="Resource library"
        description="PYQs, formula sheets, notes and recordings. Members-only items ask for sign-in on the Hub before revealing the link."
        actions={
          <button
            type="button"
            onClick={() =>
              setDraft({ ...EMPTY, createdAt: new Date().toISOString() })
            }
            className="btn border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm hover:bg-forest-900"
          >
            <Plus size={14} aria-hidden="true" />
            Add resource
          </button>
        }
      />

      {!resources.length ? (
        <div className="mb-5">
          <Notice tone="warn">
            The vault is empty. Add the first PYQ bundle or paste a drive link.
          </Notice>
        </div>
      ) : null}

      <Panel title="Library" description={`${resources.length} item${resources.length === 1 ? "" : "s"}`}>
        <TableShell
          headers={["Title", "Kind", "Course", "Visibility", "Added", ""]}
          isEmpty={!resources.length}
          empty="No resources yet."
        >
          {resources.map((resource) => (
            <tr key={resource.id}>
              <Td>
                <p className="font-bold text-forest-dark">{resource.title}</p>
                <p className="font-mono text-[10px] text-gray-500">
                  {resource.size || "—"}
                </p>
              </Td>
              <Td>{resource.kind}</Td>
              <Td>{resource.course || "—"}</Td>
              <Td>
                <Badge tone={resource.visibility === "public" ? "forest" : "amber"}>
                  {resource.visibility}
                </Badge>
              </Td>
              <Td className="font-mono text-[10px]">{formatDate(resource.createdAt)}</Td>
              <Td>
                <RowActions>
                  {resource.url ? (
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                    >
                      <ExternalLink size={10} aria-hidden="true" />
                      Open
                    </a>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setDraft(resource)}
                    className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => toggle(resource)}
                    className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                  >
                    {resource.visibility === "public" ? "Members only" : "Make public"}
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(resource)}
                    aria-label={`Delete ${resource.title}`}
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
        title={draft?.id ? "Edit resource" : "Add resource"}
        description="Paste a Google Drive or hosted file link; no upload is required."
        eyebrow="Resource library"
      >
        {draft ? (
          <div className="space-y-3">
            <Field label="Title">
              <input
                className="field"
                value={draft.title}
                onChange={(event) => setDraft({ ...draft, title: event.target.value })}
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Kind">
                <select
                  className="field"
                  value={draft.kind}
                  onChange={(event) => setDraft({ ...draft, kind: event.target.value })}
                >
                  {KINDS.map((kind) => (
                    <option key={kind} value={kind}>
                      {kind}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Size">
                <input
                  className="field"
                  value={draft.size}
                  placeholder="4.1 MB"
                  onChange={(event) => setDraft({ ...draft, size: event.target.value })}
                />
              </Field>
            </div>
            <Field label="Course">
              <input
                className="field"
                value={draft.course}
                onChange={(event) => setDraft({ ...draft, course: event.target.value })}
              />
            </Field>
            <Field label="Link" hint="Leave empty to keep the current request flow.">
              <input
                className="field"
                value={draft.url}
                placeholder="https://drive.google.com/…"
                onChange={(event) => setDraft({ ...draft, url: event.target.value })}
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Visibility">
                <select
                  className="field"
                  value={draft.visibility}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      visibility: event.target.value as Resource["visibility"],
                    })
                  }
                >
                  <option value="public">Public</option>
                  <option value="members">Members only</option>
                </select>
              </Field>
              <Field label="Domain">
                <input
                  className="field"
                  value={draft.domain}
                  placeholder="Optional"
                  onChange={(event) => setDraft({ ...draft, domain: event.target.value })}
                />
              </Field>
            </div>
            <button
              type="button"
              onClick={save}
              className="btn w-full border-forest-dark bg-forest-base px-4 py-2.5 text-sm text-sand-50 shadow-tactile-sm"
            >
              Save resource
            </button>
          </div>
        ) : null}
      </Dialog>
    </div>
  );
}
