"use client";

import { useState } from "react";
import { Copy, ExternalLink, Plus, Printer, RefreshCw, Trash2 } from "lucide-react";
import {
  AdminPageHeader,
  Badge,
  Field,
  Notice,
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
import { certificateCode, formatDate } from "@/lib/format";
import type { Certificate, Student } from "@/lib/types";

const EMPTY: Certificate = {
  id: "",
  code: "",
  studentName: "",
  roll: "",
  eventTitle: "",
  position: "1st",
  domain: "House",
  issuedAt: "",
  issuedBy: "Namdapha House Council",
  status: "issued",
  note: "",
};

export default function AdminCertificatesPage() {
  const { profile } = useAuth();
  const { toast } = useToast();
  const { rows } = useCollection<Certificate>("certificates");
  const { rows: students } = useCollection<Student>("students");
  const [draft, setDraft] = useState<Certificate | null>(null);

  const certificates = [...rows].sort((a, b) =>
    (b.issuedAt ?? "").localeCompare(a.issuedAt ?? ""),
  );

  async function save() {
    if (!profile || !draft) return;
    if (!draft.studentName.trim() || !draft.roll.trim()) {
      toast({ title: "Student name and roll are required", tone: "error" });
      return;
    }
    const code = (draft.code || certificateCode()).toUpperCase();
    try {
      await getStore().put("certificates", code, {
        code,
        studentName: draft.studentName,
        roll: draft.roll,
        eventTitle: draft.eventTitle,
        position: draft.position,
        domain: draft.domain,
        issuedAt: draft.issuedAt || new Date().toISOString().slice(0, 10),
        issuedBy: draft.issuedBy || profile.name,
        status: draft.status,
        note: draft.note,
      });
      await logAudit(profile, "certificates:write", `certificates/${code}`, `${draft.studentName} · ${draft.eventTitle}`);
      setDraft(null);
      toast({
        title: "Certificate issued",
        description: `Verify link: /verify/${code}`,
      });
    } catch (error) {
      toast({ title: "Save failed", description: String(error), tone: "error" });
    }
  }

  async function toggleStatus(certificate: Certificate) {
    if (!profile) return;
    const status = certificate.status === "issued" ? "revoked" : "issued";
    await getStore().patch("certificates", certificate.code, { status });
    await logAudit(profile, "certificates:write", `certificates/${certificate.code}`, `${certificate.studentName} → ${status}`);
    toast({ title: `Certificate ${status}`, tone: status === "issued" ? "success" : "info" });
  }

  async function remove(certificate: Certificate) {
    if (!profile) return;
    if (!window.confirm(`Delete certificate ${certificate.code}? The verify link will stop working.`)) return;
    await getStore().remove("certificates", certificate.code);
    await logAudit(profile, "certificates:write", `certificates/${certificate.code}`, `Deleted ${certificate.studentName}`);
    toast({ title: "Certificate deleted", tone: "info" });
  }

  async function copyLink(code: string) {
    const url = `${window.location.origin}/verify/${code}`;
    try {
      await navigator.clipboard.writeText(url);
      toast({ title: "Verify link copied", description: url });
    } catch {
      toast({ title: "Copy failed", description: url, tone: "error" });
    }
  }

  return (
    <div>
      <AdminPageHeader
        eyebrow="Certificates • Division 2.5"
        title="Certificate register"
        description="Issue printable certificates with a unique code. Anyone can check a code at /verify — no login needed."
        actions={
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...EMPTY,
                code: certificateCode(),
                issuedAt: new Date().toISOString().slice(0, 10),
              })
            }
            className="btn border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm hover:bg-forest-900"
          >
            <Plus size={14} aria-hidden="true" />
            Issue certificate
          </button>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Issued" value={certificates.filter((row) => row.status === "issued").length} />
        <StatCard label="Revoked" value={certificates.filter((row) => row.status === "revoked").length} tone="alert" />
        <StatCard label="Verify page" value="/verify" hint="Public lookup by code" />
        <StatCard label="Format" value="NAM-YYYY-XXXX" />
      </div>

      {!certificates.length ? (
        <div className="mb-5">
          <Notice tone="info">
            No certificates yet. Issue one after publishing a result; the code is
            generated automatically and can be edited.
          </Notice>
        </div>
      ) : null}

      <Panel title="Register" description="Codes are stored uppercase and used as the document id">
        <TableShell
          headers={["Code", "Student", "Award", "Issued", "Status", ""]}
          isEmpty={!certificates.length}
          empty="No certificates issued yet."
        >
          {certificates.map((certificate) => (
            <tr key={certificate.id}>
              <Td className="font-mono text-[10px] font-bold text-forest-dark">
                {certificate.code}
              </Td>
              <Td>
                <p className="font-bold text-forest-dark">{certificate.studentName}</p>
                <p className="font-mono text-[10px] text-gray-500">{certificate.roll}</p>
              </Td>
              <Td>
                <p>{certificate.eventTitle}</p>
                <p className="font-mono text-[10px] text-gray-500">
                  {certificate.position} · {certificate.domain}
                </p>
              </Td>
              <Td className="font-mono text-[10px]">{formatDate(certificate.issuedAt)}</Td>
              <Td>
                <Badge tone={certificate.status === "issued" ? "forest" : "red"}>
                  {certificate.status}
                </Badge>
              </Td>
              <Td>
                <RowActions>
                  <button
                    type="button"
                    onClick={() => copyLink(certificate.code)}
                    className="inline-flex items-center gap-1 rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                  >
                    <Copy size={10} aria-hidden="true" />
                    Link
                  </button>
                  <a
                    href={`/verify/${certificate.code}`}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                  >
                    <Printer size={10} aria-hidden="true" />
                    Print
                  </a>
                  <button
                    type="button"
                    onClick={() => setDraft(certificate)}
                    className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleStatus(certificate)}
                    className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                  >
                    {certificate.status === "issued" ? "Revoke" : "Reinstate"}
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(certificate)}
                    aria-label={`Delete certificate ${certificate.code}`}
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
        title={draft?.id ? "Edit certificate" : "Issue certificate"}
        description="The verify page reads this document directly."
        eyebrow="Certificate generator"
      >
        {draft ? (
          <div className="space-y-3">
            <div className="grid grid-cols-[1fr_auto] items-end gap-2">
              <Field label="Certificate code">
                <input
                  className="field font-mono uppercase"
                  value={draft.code}
                  onChange={(event) =>
                    setDraft({ ...draft, code: event.target.value.toUpperCase() })
                  }
                />
              </Field>
              <button
                type="button"
                onClick={() => setDraft({ ...draft, code: certificateCode() })}
                className="mb-0.5 grid h-9 w-9 place-items-center rounded-md border border-forest-base/30 bg-white text-forest-800 hover:bg-sand-100"
                aria-label="Generate a new code"
              >
                <RefreshCw size={13} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Roll number">
                <input
                  className="field"
                  list="certificate-rolls"
                  value={draft.roll}
                  onChange={(event) => {
                    const student = students.find(
                      (row) => row.roll === event.target.value,
                    );
                    setDraft({
                      ...draft,
                      roll: event.target.value,
                      studentName: student?.name ?? draft.studentName,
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
            <datalist id="certificate-rolls">
              {students.map((student) => (
                <option key={student.roll} value={student.roll}>
                  {student.name}
                </option>
              ))}
            </datalist>
            <Field label="Event / award">
              <input
                className="field"
                value={draft.eventTitle}
                onChange={(event) =>
                  setDraft({ ...draft, eventTitle: event.target.value })
                }
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Position">
                <input
                  className="field"
                  value={draft.position}
                  onChange={(event) =>
                    setDraft({ ...draft, position: event.target.value })
                  }
                />
              </Field>
              <Field label="Domain">
                <input
                  className="field"
                  value={draft.domain}
                  onChange={(event) =>
                    setDraft({ ...draft, domain: event.target.value })
                  }
                />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Issued on">
                <input
                  className="field"
                  type="date"
                  value={draft.issuedAt}
                  onChange={(event) =>
                    setDraft({ ...draft, issuedAt: event.target.value })
                  }
                />
              </Field>
              <Field label="Issued by">
                <input
                  className="field"
                  value={draft.issuedBy}
                  onChange={(event) =>
                    setDraft({ ...draft, issuedBy: event.target.value })
                  }
                />
              </Field>
            </div>
            <Field label="Status">
              <select
                className="field"
                value={draft.status}
                onChange={(event) =>
                  setDraft({
                    ...draft,
                    status: event.target.value as Certificate["status"],
                  })
                }
              >
                <option value="issued">Issued</option>
                <option value="revoked">Revoked</option>
              </select>
            </Field>
            <Field label="Internal note">
              <input
                className="field"
                value={draft.note}
                onChange={(event) => setDraft({ ...draft, note: event.target.value })}
              />
            </Field>
            <button
              type="button"
              onClick={save}
              className="btn w-full border-forest-dark bg-forest-base px-4 py-2.5 text-sm text-sand-50 shadow-tactile-sm"
            >
              Save certificate
            </button>
            {draft.code ? (
              <a
                href={`/verify/${draft.code}`}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center justify-center gap-1.5 font-mono text-[10px] font-bold text-forest-700 underline decoration-dotted underline-offset-4"
              >
                <ExternalLink size={11} aria-hidden="true" />
                Preview the public verify page
              </a>
            ) : null}
          </div>
        ) : null}
      </Dialog>
    </div>
  );
}
