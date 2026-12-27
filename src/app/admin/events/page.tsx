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
import { formatDateTime, slug } from "@/lib/format";
import { DOMAINS } from "@/content/site";
import type { ArenaEvent, Domain, EventStatus } from "@/lib/types";

const CATEGORIES: ArenaEvent["category"][] = ["Esports", "Creative", "Tech", "Sports"];
const STATUSES: EventStatus[] = ["draft", "upcoming", "live", "completed", "archived"];

const STATUS_TONE: Record<EventStatus, "gray" | "forest" | "amber" | "blue" | "red"> = {
  draft: "gray",
  upcoming: "blue",
  live: "amber",
  completed: "forest",
  archived: "gray",
};

const EMPTY: ArenaEvent = {
  id: "",
  title: "",
  host: "",
  domain: "",
  category: "Tech",
  startsAt: "",
  location: "Online",
  blurb: "",
  status: "draft",
  seats: 100,
  taken: 0,
  registrationUrl: "",
  createdAt: "",
};

function toLocalInput(value: string): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export default function AdminEventsPage() {
  const { profile } = useAuth();
  const { toast } = useToast();
  const { rows } = useCollection<ArenaEvent>("events");
  const { rows: domainRows } = useCollection<Domain>("domains");
  const [draft, setDraft] = useState<ArenaEvent | null>(null);

  const domainNames = useMemo(() => {
    const names = domainRows.length
      ? domainRows.map((row) => row.name)
      : DOMAINS.map((row) => row.name);
    return visibleDomains(profile, names);
  }, [domainRows, profile]);

  const events = useMemo(() => {
    const scoped = isAdmin(profile?.role)
      ? rows
      : rows.filter((row) => canAccessDomain(profile, row.domain));
    return [...scoped].sort((a, b) => (b.startsAt ?? "").localeCompare(a.startsAt ?? ""));
  }, [rows, profile]);

  async function save() {
    if (!profile || !draft) return;
    if (!draft.title.trim()) {
      toast({ title: "Give the event a title", tone: "error" });
      return;
    }
    if (!draft.domain) {
      toast({ title: "Pick a domain", tone: "error" });
      return;
    }
    if (!canAccessDomain(profile, draft.domain)) {
      toast({
        title: "Outside your domains",
        description: "Moderators can only create events for domains assigned to them.",
        tone: "error",
      });
      return;
    }
    const id = draft.id || `evt-${slug(draft.title).slice(0, 44)}`;
    try {
      await getStore().put("events", id, {
        title: draft.title,
        host: draft.host,
        domain: draft.domain,
        category: draft.category,
        startsAt: draft.startsAt ? new Date(draft.startsAt).toISOString() : "",
        location: draft.location,
        blurb: draft.blurb,
        status: draft.status,
        seats: Number(draft.seats) || 0,
        taken: Number(draft.taken) || 0,
        registrationUrl: draft.registrationUrl,
        createdAt: draft.createdAt || new Date().toISOString(),
      });
      await logAudit(profile, "events:write", `events/${id}`, `${draft.title} · ${draft.status}`);
      setDraft(null);
      toast({ title: "Event saved" });
    } catch (error) {
      toast({ title: "Save failed", description: String(error), tone: "error" });
    }
  }

  async function setStatus(event: ArenaEvent, status: EventStatus) {
    if (!profile || !canAccessDomain(profile, event.domain)) return;
    await getStore().patch("events", event.id, { status });
    await logAudit(profile, "events:write", `events/${event.id}`, `${event.title} → ${status}`);
    toast({ title: `${event.title} is now ${status}`, tone: "info" });
  }

  async function remove(event: ArenaEvent) {
    if (!profile || !canAccessDomain(profile, event.domain)) return;
    if (!window.confirm(`Delete "${event.title}"? Results already recorded are kept.`)) return;
    await getStore().remove("events", event.id);
    await logAudit(profile, "events:write", `events/${event.id}`, `Deleted ${event.title}`);
    toast({ title: "Event deleted", tone: "info" });
  }

  return (
    <div>
      <AdminPageHeader
        eyebrow="The Arena • Events"
        title="Events calendar"
        description="Draft, publish and archive house events. Only upcoming and live events appear on the public Arena page."
        actions={
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...EMPTY,
                domain: domainNames[0] ?? "",
                host: domainNames[0] ?? "",
                startsAt: toLocalInput(new Date(Date.now() + 7 * 864e5).toISOString()),
              })
            }
            className="btn border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm hover:bg-forest-900"
          >
            <Plus size={14} aria-hidden="true" />
            New event
          </button>
        }
      />

      {!isAdmin(profile?.role) ? (
        <div className="mb-5">
          <Notice tone="info">
            You are scoped to {profile?.domains.join(", ") || "no domains yet"}.
            Ask a Super Admin to widen your access.
          </Notice>
        </div>
      ) : null}

      <Panel
        title="All events"
        description={`${events.length} record${events.length === 1 ? "" : "s"} you can manage`}
      >
        <TableShell
          headers={["Event", "Domain", "Category", "Starts", "Status", "Seats", ""]}
          isEmpty={!events.length}
          empty="No events yet. Create the first one."
        >
          {events.map((event) => (
            <tr key={event.id}>
              <Td>
                <p className="font-bold text-forest-dark">{event.title}</p>
                <p className="font-mono text-[10px] text-gray-500">{event.host}</p>
              </Td>
              <Td>{event.domain}</Td>
              <Td>{event.category}</Td>
              <Td className="font-mono text-[10px]">{formatDateTime(event.startsAt)}</Td>
              <Td>
                <Badge tone={STATUS_TONE[event.status]}>{event.status}</Badge>
              </Td>
              <Td className="font-mono text-[10px]">
                {event.taken}/{event.seats}
              </Td>
              <Td>
                <RowActions>
                  <button
                    type="button"
                    onClick={() => setDraft({ ...event, startsAt: toLocalInput(event.startsAt) })}
                    className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                  >
                    Edit
                  </button>
                  <select
                    aria-label={`Status for ${event.title}`}
                    value={event.status}
                    onChange={(change) => setStatus(event, change.target.value as EventStatus)}
                    className="rounded-md border border-forest-base/30 bg-white px-1.5 py-1 font-mono text-[10px] font-bold text-forest-800"
                  >
                    {STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => remove(event)}
                    aria-label={`Delete ${event.title}`}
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
        title={draft?.id ? "Edit event" : "Create event"}
        description="Publish when the details are final — drafts stay off the public page."
        eyebrow="Event editor"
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
              <Field label="Category">
                <select
                  className="field"
                  value={draft.category}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      category: event.target.value as ArenaEvent["category"],
                    })
                  }
                >
                  {CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <Field label="Host" hint="Shown under the title, e.g. Geek Squad × Pulse of Arts">
              <input
                className="field"
                value={draft.host}
                onChange={(event) => setDraft({ ...draft, host: event.target.value })}
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Starts">
                <input
                  className="field"
                  type="datetime-local"
                  value={draft.startsAt}
                  onChange={(event) =>
                    setDraft({ ...draft, startsAt: event.target.value })
                  }
                />
              </Field>
              <Field label="Status">
                <select
                  className="field"
                  value={draft.status}
                  onChange={(event) =>
                    setDraft({ ...draft, status: event.target.value as EventStatus })
                  }
                >
                  {STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Location">
                <input
                  className="field"
                  value={draft.location}
                  onChange={(event) =>
                    setDraft({ ...draft, location: event.target.value })
                  }
                />
              </Field>
              <Field label="Registration URL">
                <input
                  className="field"
                  value={draft.registrationUrl}
                  onChange={(event) =>
                    setDraft({ ...draft, registrationUrl: event.target.value })
                  }
                />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Seats">
                <input
                  className="field"
                  type="number"
                  min={0}
                  value={draft.seats}
                  onChange={(event) =>
                    setDraft({ ...draft, seats: Number(event.target.value) })
                  }
                />
              </Field>
              <Field label="Seats taken">
                <input
                  className="field"
                  type="number"
                  min={0}
                  value={draft.taken}
                  onChange={(event) =>
                    setDraft({ ...draft, taken: Number(event.target.value) })
                  }
                />
              </Field>
            </div>
            <Field label="Blurb">
              <textarea
                className="field min-h-20"
                value={draft.blurb}
                onChange={(event) => setDraft({ ...draft, blurb: event.target.value })}
              />
            </Field>
            <button
              type="button"
              onClick={save}
              className="btn w-full border-forest-dark bg-forest-base px-4 py-2.5 text-sm text-sand-50 shadow-tactile-sm"
            >
              Save event
            </button>
          </div>
        ) : null}
      </Dialog>
    </div>
  );
}
