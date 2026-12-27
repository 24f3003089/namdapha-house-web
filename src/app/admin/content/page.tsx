"use client";

import { useMemo, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import {
  AdminPageHeader,
  Field,
  Notice,
  Panel,
} from "@/components/admin/AdminUI";
import { useToast } from "@/components/ui/Toast";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useDoc } from "@/lib/data/hooks";
import { getStore } from "@/lib/data/store";
import { logAudit } from "@/lib/data/audit";
import { buildSeed } from "@/lib/data/seed";
import type { Highlight, SiteContent } from "@/lib/types";

const FALLBACK = buildSeed().content[0] as unknown as SiteContent;

export default function AdminContentPage() {
  const { profile } = useAuth();
  const { toast } = useToast();
  const { data, loading } = useDoc<SiteContent>("content", "site");
  const [edited, setEdited] = useState<SiteContent | null>(null);
  const [saving, setSaving] = useState(false);

  // Merge the live document over the starter copy without an effect: until the
  // admin types, the form simply reflects whatever the database holds.
  const merged = useMemo<SiteContent>(() => {
    if (!data) return FALLBACK;
    return {
      ...FALLBACK,
      ...data,
      house: { ...FALLBACK.house, ...data.house },
      overview: { ...FALLBACK.overview, ...data.overview },
    };
  }, [data]);

  const draft = edited ?? merged;

  function setDraft(next: SiteContent | ((current: SiteContent) => SiteContent)) {
    setEdited((previous) =>
      typeof next === "function" ? next(previous ?? merged) : next,
    );
  }

  function setHouse<K extends keyof SiteContent["house"]>(
    key: K,
    value: SiteContent["house"][K],
  ) {
    setDraft((current) => ({ ...current, house: { ...current.house, [key]: value } }));
  }

  function setOverview<K extends keyof SiteContent["overview"]>(
    key: K,
    value: SiteContent["overview"][K],
  ) {
    setDraft((current) => ({
      ...current,
      overview: { ...current.overview, [key]: value },
    }));
  }

  function setHighlight(index: number, patch: Partial<Highlight>) {
    setDraft((current) => ({
      ...current,
      highlights: current.highlights.map((row, i) =>
        i === index ? { ...row, ...patch } : row,
      ),
    }));
  }

  async function save() {
    if (!profile) return;
    setSaving(true);
    try {
      const payload: SiteContent = {
        ...draft,
        id: "site",
        house: {
          ...draft.house,
          communities: Number(draft.house.communities) || 0,
        },
        updatedAt: new Date().toISOString(),
      };
      await getStore().put("content", "site", payload as unknown as Record<string, unknown>);
      await logAudit(profile, "content:write", "content/site", "Updated house story and highlights");
      toast({ title: "House content saved", tone: "success" });
    } catch (error) {
      toast({
        title: "Could not save",
        description: error instanceof Error ? error.message : "Try again.",
        tone: "error",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <AdminPageHeader
        eyebrow="The House • Division 2.1"
        title="House content"
        description="The words and numbers behind the landing page, the House overview and the disclosure line. Everything here is editable without touching code."
        actions={
          <button
            type="button"
            onClick={save}
            disabled={saving || loading}
            className="btn border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm hover:bg-forest-900"
          >
            <Save size={14} aria-hidden="true" />
            {saving ? "Saving…" : "Save content"}
          </button>
        }
      />

      {!data && !loading ? (
        <div className="mb-5">
          <Notice tone="warn">
            No <code>content/site</code> document yet. The form below is filled
            with the starter copy; saving creates the document.
          </Notice>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Panel title="House identity" description="Name, motto and the facts strip">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="House name">
              <input
                className="field"
                value={draft.house.name}
                onChange={(event) => setHouse("name", event.target.value)}
              />
            </Field>
            <Field label="Short name">
              <input
                className="field"
                value={draft.house.short}
                onChange={(event) => setHouse("short", event.target.value)}
              />
            </Field>
            <Field label="Programme" className="sm:col-span-2">
              <input
                className="field"
                value={draft.house.programme}
                onChange={(event) => setHouse("programme", event.target.value)}
              />
            </Field>
            <Field label="Motto" className="sm:col-span-2">
              <input
                className="field"
                value={draft.house.motto}
                onChange={(event) => setHouse("motto", event.target.value)}
              />
            </Field>
            <Field label="Founded">
              <input
                className="field"
                value={draft.house.founded}
                onChange={(event) => setHouse("founded", event.target.value)}
              />
            </Field>
            <Field label="Mascot">
              <input
                className="field"
                value={draft.house.mascot}
                onChange={(event) => setHouse("mascot", event.target.value)}
              />
            </Field>
            <Field label="Coordinates">
              <input
                className="field"
                value={draft.house.coords}
                onChange={(event) => setHouse("coords", event.target.value)}
              />
            </Field>
            <Field label="Location">
              <input
                className="field"
                value={draft.house.location}
                onChange={(event) => setHouse("location", event.target.value)}
              />
            </Field>
            <Field label="Members label" hint="Displayed as-is, e.g. 5,000+">
              <input
                className="field"
                value={draft.house.members}
                onChange={(event) => setHouse("members", event.target.value)}
              />
            </Field>
            <Field label="Events a year">
              <input
                className="field"
                value={draft.house.events}
                onChange={(event) => setHouse("events", event.target.value)}
              />
            </Field>
            <Field label="Communities">
              <input
                className="field"
                type="number"
                min={0}
                value={draft.house.communities}
                onChange={(event) =>
                  setHouse("communities", Number(event.target.value))
                }
              />
            </Field>
            <Field label="Support">
              <input
                className="field"
                value={draft.house.support}
                onChange={(event) => setHouse("support", event.target.value)}
              />
            </Field>
          </div>
        </Panel>

        <Panel title="Overview copy" description="The introduction, vision and culture blocks">
          <div className="space-y-4">
            <Field label="Headline">
              <input
                className="field"
                value={draft.overview.headline}
                onChange={(event) => setOverview("headline", event.target.value)}
              />
            </Field>
            <Field label="Sub-headline">
              <input
                className="field"
                value={draft.overview.subhead}
                onChange={(event) => setOverview("subhead", event.target.value)}
              />
            </Field>
            <Field label="Introduction">
              <textarea
                className="field min-h-28"
                value={draft.overview.intro}
                onChange={(event) => setOverview("intro", event.target.value)}
              />
            </Field>
            <Field label="Vision">
              <textarea
                className="field min-h-20"
                value={draft.overview.vision}
                onChange={(event) => setOverview("vision", event.target.value)}
              />
            </Field>
            <Field label="Culture">
              <textarea
                className="field min-h-20"
                value={draft.overview.culture}
                onChange={(event) => setOverview("culture", event.target.value)}
              />
            </Field>
          </div>
        </Panel>
      </div>

      <Panel
        title="Homepage highlights"
        description="Short cards shown on the landing page"
        className="mt-6"
        actions={
          <button
            type="button"
            onClick={() =>
              setDraft((current) => ({
                ...current,
                highlights: [
                  ...current.highlights,
                  { title: "New highlight", body: "", tag: "House" },
                ],
              }))
            }
            className="inline-flex items-center gap-1 rounded-md border border-forest-base/30 bg-white px-2.5 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
          >
            <Plus size={11} aria-hidden="true" />
            Add highlight
          </button>
        }
      >
        <div className="space-y-3">
          {draft.highlights.map((highlight, index) => (
            <div
              key={index}
              className="grid grid-cols-1 gap-2 rounded-xl border border-gray-200 bg-sand-50 p-3 sm:grid-cols-[1fr_1.4fr_9rem_auto]"
            >
              <input
                className="field"
                aria-label={`Highlight ${index + 1} title`}
                value={highlight.title}
                onChange={(event) => setHighlight(index, { title: event.target.value })}
              />
              <input
                className="field"
                aria-label={`Highlight ${index + 1} body`}
                value={highlight.body}
                onChange={(event) => setHighlight(index, { body: event.target.value })}
              />
              <input
                className="field"
                aria-label={`Highlight ${index + 1} tag`}
                value={highlight.tag}
                onChange={(event) => setHighlight(index, { tag: event.target.value })}
              />
              <button
                type="button"
                aria-label={`Remove highlight ${index + 1}`}
                onClick={() =>
                  setDraft((current) => ({
                    ...current,
                    highlights: current.highlights.filter((_, i) => i !== index),
                  }))
                }
                className="grid h-9 w-9 place-items-center rounded-md border border-red-300 bg-red-50 text-red-700 hover:bg-red-100"
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
          {!draft.highlights.length ? (
            <p className="font-mono text-[11px] text-gray-500">
              No highlights. Add one to fill the landing page strip.
            </p>
          ) : null}
        </div>
      </Panel>

      <Panel title="Disclosure" description="Shown in the footer and on data-heavy pages" className="mt-6">
        <Field label="Disclaimer text">
          <textarea
            className="field min-h-24"
            value={draft.disclosure}
            onChange={(event) =>
              setDraft((current) => ({ ...current, disclosure: event.target.value }))
            }
          />
        </Field>
      </Panel>
    </div>
  );
}
