"use client";

import { useMemo, useState } from "react";
import { Mail, Plus, Save, Send, Trash2 } from "lucide-react";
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
import { formatDateTime } from "@/lib/format";
import { visibleDomains } from "@/lib/roles";
import type { Domain, EmailLog, EmailTemplate, Student } from "@/lib/types";

type Tab = "compose" | "templates" | "log";

const PLACEHOLDERS = [
  "{{name}}",
  "{{roll}}",
  "{{event}}",
  "{{position}}",
  "{{points}}",
  "{{code}}",
  "{{date}}",
];

const EMPTY_TEMPLATE: EmailTemplate = {
  id: "",
  name: "",
  subject: "",
  body: "",
  updatedAt: "",
};

function fill(text: string, values: Record<string, string>): string {
  return Object.entries(values).reduce(
    (output, [key, value]) => output.replaceAll(`{{${key}}}`, value),
    text,
  );
}

export default function AdminEmailsPage() {
  const { profile } = useAuth();
  const { toast } = useToast();
  const { rows: templates } = useCollection<EmailTemplate>("emailTemplates");
  const { rows: students } = useCollection<Student>("students");
  const { rows: logs } = useCollection<EmailLog>("emailLogs");
  const { rows: domainRows } = useCollection<Domain>("domains");

  const [tab, setTab] = useState<Tab>("compose");
  const [templateId, setTemplateId] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [domain, setDomain] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [templateDraft, setTemplateDraft] = useState<EmailTemplate | null>(null);

  const domainNames = useMemo(() => {
    const names = domainRows.length
      ? domainRows.map((row) => row.name)
      : Array.from(new Set(students.map((row) => row.domain)));
    return visibleDomains(profile, names);
  }, [domainRows, students, profile]);

  const recipients = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return students
      .filter((student) => student.email)
      .filter((student) => domain === "all" || student.domain === domain)
      .filter(
        (student) =>
          !needle ||
          student.name.toLowerCase().includes(needle) ||
          student.roll.toLowerCase().includes(needle) ||
          student.email.toLowerCase().includes(needle),
      )
      .slice(0, 60);
  }, [students, domain, query]);

  const chosen = students.filter((student) => selected.includes(student.roll));
  const previewStudent = chosen[0] ?? recipients[0] ?? null;

  const previewValues: Record<string, string> = {
    name: previewStudent?.name ?? "Student name",
    roll: previewStudent?.roll ?? "23f2000000",
    event: "Prompt to Pixel: Generative AI Showdown",
    position: "1st",
    points: "120",
    code: "NAM-2026-AB12",
    date: "14 Nov 2026",
  };

  function applyTemplate(id: string) {
    setTemplateId(id);
    const template = templates.find((row) => row.id === id);
    if (!template) return;
    setSubject(template.subject);
    setBody(template.body);
  }

  function toggleRecipient(roll: string) {
    setSelected((current) =>
      current.includes(roll)
        ? current.filter((item) => item !== roll)
        : [...current, roll],
    );
  }

  async function record(status: EmailLog["status"], note: string) {
    if (!profile) return;
    if (!chosen.length) {
      toast({ title: "Choose at least one recipient", tone: "error" });
      return;
    }
    const id = await getStore().add("emailLogs", {
      subject,
      recipients: chosen.map((student) => student.email),
      sentBy: profile.name,
      sentAt: new Date().toISOString(),
      status,
      note,
    });
    await logAudit(
      profile,
      "emails:write",
      `emailLogs/${id}`,
      `${status} · ${chosen.length} recipients · ${subject}`,
    );
    toast({
      title: status === "drafted" ? "Draft saved" : "Handed to your mail client",
      description: `${chosen.length} recipient${chosen.length === 1 ? "" : "s"} recorded in the log.`,
    });
  }

  function openMailClient() {
    if (!chosen.length || !subject.trim()) {
      toast({ title: "Add recipients and a subject first", tone: "error" });
      return;
    }
    const bcc = chosen.map((student) => student.email).join(",");
    const href = `mailto:?bcc=${encodeURIComponent(bcc)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fill(body, previewValues))}`;
    window.open(href, "_self");
    void record("queued", "Opened in the local mail client");
  }

  async function saveTemplate() {
    if (!profile || !templateDraft) return;
    const id = templateDraft.id || `tpl-${Date.now().toString(36)}`;
    await getStore().put("emailTemplates", id, {
      name: templateDraft.name || "Untitled template",
      subject: templateDraft.subject,
      body: templateDraft.body,
      updatedAt: new Date().toISOString(),
    });
    await logAudit(profile, "emails:write", `emailTemplates/${id}`, `Saved ${templateDraft.name}`);
    setTemplateDraft(null);
    toast({ title: "Template saved" });
  }

  async function removeTemplate(template: EmailTemplate) {
    if (!profile) return;
    if (!window.confirm(`Delete the "${template.name}" template?`)) return;
    await getStore().remove("emailTemplates", template.id);
    await logAudit(profile, "emails:write", `emailTemplates/${template.id}`, `Deleted ${template.name}`);
    toast({ title: "Template deleted", tone: "info" });
  }

  return (
    <div>
      <AdminPageHeader
        eyebrow="Outreach • Email drafter"
        title="Email drafter"
        description="Pick a template, choose recipients from the registry, preview the merge, then hand it to your mail client. Every send is logged."
      />

      <div className="mb-5 flex flex-wrap gap-1.5 rounded-xl border-2 border-forest-base/20 bg-sand-100 p-1.5">
        {(["compose", "templates", "log"] as Tab[]).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            aria-pressed={tab === item}
            className={`rounded-lg px-3 py-1.5 font-mono text-[11px] font-bold capitalize transition-colors ${
              tab === item
                ? "bg-forest-base text-sand-50 shadow-tactile-sm"
                : "text-gray-600 hover:text-forest-dark"
            }`}
          >
            {item === "log" ? "Send log" : item}
          </button>
        ))}
      </div>

      {tab === "compose" ? (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <Panel title="Message" description="Placeholders are replaced per recipient">
            <div className="space-y-3">
              <Field label="Template">
                <select
                  className="field"
                  value={templateId}
                  onChange={(event) => applyTemplate(event.target.value)}
                >
                  <option value="">Start from scratch…</option>
                  {templates.map((template) => (
                    <option key={template.id} value={template.id}>
                      {template.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Subject">
                <input
                  className="field"
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  placeholder="You placed {{position}} at {{event}}"
                />
              </Field>
              <Field label="Body">
                <textarea
                  className="field min-h-52"
                  value={body}
                  onChange={(event) => setBody(event.target.value)}
                  placeholder={"Hi {{name}},\n\n…"}
                />
              </Field>
              <div>
                <p className="field-label">Available placeholders</p>
                <div className="flex flex-wrap gap-1.5">
                  {PLACEHOLDERS.map((token) => (
                    <button
                      key={token}
                      type="button"
                      onClick={() => setBody((current) => `${current}${token}`)}
                      className="rounded border border-forest-base/30 bg-sand-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-200"
                    >
                      {token}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Panel>

          <div className="space-y-6">
            <Panel
              title="Recipients"
              description={`${chosen.length} selected of ${recipients.length} shown`}
            >
              <div className="mb-3 grid grid-cols-2 gap-2">
                <select
                  aria-label="Filter recipients by domain"
                  className="field"
                  value={domain}
                  onChange={(event) => setDomain(event.target.value)}
                >
                  <option value="all">All domains</option>
                  {domainNames.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
                <input
                  className="field"
                  type="search"
                  placeholder="Search name or roll"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  aria-label="Search recipients"
                />
              </div>
              <div className="max-h-64 overflow-y-auto rounded-lg border border-gray-200">
                {recipients.length ? (
                  <ul className="divide-y divide-gray-100">
                    {recipients.map((student) => (
                      <li key={student.roll}>
                        <label className="flex cursor-pointer items-center gap-2 px-2.5 py-1.5 hover:bg-sand-50">
                          <input
                            type="checkbox"
                            checked={selected.includes(student.roll)}
                            onChange={() => toggleRecipient(student.roll)}
                            className="h-3.5 w-3.5 accent-forest-700"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[11px] font-bold text-forest-dark">
                              {student.name}
                            </span>
                            <span className="block truncate font-mono text-[9px] text-gray-500">
                              {student.roll} · {student.email}
                            </span>
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="p-4 font-mono text-[10px] text-gray-500">
                    No recipients match. Seed the registry or change the filter.
                  </p>
                )}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setSelected(
                      Array.from(
                        new Set([...selected, ...recipients.map((row) => row.roll)]),
                      ),
                    )
                  }
                  className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                >
                  Select shown
                </button>
                <button
                  type="button"
                  onClick={() => setSelected([])}
                  className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                >
                  Clear
                </button>
              </div>
            </Panel>

            <Panel title="Preview" description={previewStudent ? `Merged for ${previewStudent.name}` : "Choose a recipient"}>
              <p className="text-xs font-bold text-forest-dark">
                {fill(subject, previewValues) || "No subject yet"}
              </p>
              <p className="mt-2 whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-gray-700">
                {fill(body, previewValues) || "No body yet."}
              </p>
            </Panel>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={openMailClient}
                className="btn border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm hover:bg-forest-900"
              >
                <Send size={14} aria-hidden="true" />
                Open in mail client
              </button>
              <button
                type="button"
                onClick={() => void record("drafted", "Saved from the email drafter")}
                className="btn border-forest-base bg-white px-4 py-2.5 text-xs text-forest-dark shadow-tactile-sm hover:bg-sand-100"
              >
                <Save size={14} aria-hidden="true" />
                Save draft
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {tab === "templates" ? (
        <Panel
          title="Templates"
          description="Reusable merge templates for winners, reminders and announcements"
          actions={
            <button
              type="button"
              onClick={() => setTemplateDraft({ ...EMPTY_TEMPLATE })}
              className="inline-flex items-center gap-1 rounded-md border border-forest-base/30 bg-white px-2.5 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
            >
              <Plus size={11} aria-hidden="true" />
              New template
            </button>
          }
        >
          <TableShell
            headers={["Name", "Subject", "Updated", ""]}
            isEmpty={!templates.length}
            empty="No templates yet."
          >
            {templates.map((template) => (
              <tr key={template.id}>
                <Td className="font-bold text-forest-dark">{template.name}</Td>
                <Td>{template.subject}</Td>
                <Td className="font-mono text-[10px]">{formatDateTime(template.updatedAt)}</Td>
                <Td>
                  <RowActions>
                    <button
                      type="button"
                      onClick={() => setTemplateDraft(template)}
                      className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => removeTemplate(template)}
                      aria-label={`Delete ${template.name}`}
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
      ) : null}

      {tab === "log" ? (
        <Panel title="Send log" description="Every draft and hand-off is recorded for accountability">
          <TableShell
            headers={["Subject", "Recipients", "Status", "By", "When"]}
            isEmpty={!logs.length}
            empty="Nothing sent or drafted yet."
          >
            {[...logs]
              .sort((a, b) => (b.sentAt ?? "").localeCompare(a.sentAt ?? ""))
              .map((log) => (
                <tr key={log.id}>
                  <Td className="font-bold text-forest-dark">{log.subject}</Td>
                  <Td className="font-mono text-[10px]">{log.recipients.length}</Td>
                  <Td>
                    <Badge tone={log.status === "sent" ? "forest" : log.status === "failed" ? "red" : "amber"}>
                      {log.status}
                    </Badge>
                  </Td>
                  <Td>{log.sentBy}</Td>
                  <Td className="font-mono text-[10px]">{formatDateTime(log.sentAt)}</Td>
                </tr>
              ))}
          </TableShell>
          <p className="mt-3 font-mono text-[10px] leading-relaxed text-gray-500">
            Real delivery is handled by your mail client today. Add a provider
            key later if you want the site to send server-side.
          </p>
        </Panel>
      ) : null}

      {!templates.length && tab === "compose" ? (
        <div className="mt-6">
          <Notice tone="info">
            No templates yet. Create one from the Templates tab — the drafter
            starts from scratch until then.
          </Notice>
        </div>
      ) : null}

      <Dialog
        open={Boolean(templateDraft)}
        onClose={() => setTemplateDraft(null)}
        title={templateDraft?.id ? "Edit template" : "New template"}
        description="Use {{name}}, {{event}}, {{position}} and friends."
        eyebrow="Email templates"
      >
        {templateDraft ? (
          <div className="space-y-3">
            <Field label="Name">
              <input
                className="field"
                value={templateDraft.name}
                onChange={(event) =>
                  setTemplateDraft({ ...templateDraft, name: event.target.value })
                }
              />
            </Field>
            <Field label="Subject">
              <input
                className="field"
                value={templateDraft.subject}
                onChange={(event) =>
                  setTemplateDraft({ ...templateDraft, subject: event.target.value })
                }
              />
            </Field>
            <Field label="Body">
              <textarea
                className="field min-h-40"
                value={templateDraft.body}
                onChange={(event) =>
                  setTemplateDraft({ ...templateDraft, body: event.target.value })
                }
              />
            </Field>
            <button
              type="button"
              onClick={saveTemplate}
              className="btn w-full border-forest-dark bg-forest-base px-4 py-2.5 text-sm text-sand-50 shadow-tactile-sm"
            >
              <Mail size={14} aria-hidden="true" />
              Save template
            </button>
          </div>
        ) : null}
      </Dialog>
    </div>
  );
}
