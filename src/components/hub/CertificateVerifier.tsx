"use client";

import { useMemo, useState, type FormEvent } from "react";
import { BadgeCheck, ShieldAlert } from "lucide-react";
import { CERTIFICATES } from "@/content/site";
import { useCollection } from "@/lib/data/hooks";
import type { Certificate } from "@/lib/types";

type Result =
  | { status: "idle" }
  | { status: "ok"; record: Certificate }
  | { status: "revoked"; record: Certificate }
  | { status: "error"; code: string };

const FALLBACK: Certificate[] = Object.entries(CERTIFICATES).map(
  ([code, value]) => ({
    id: code,
    code,
    studentName: value.student,
    roll: value.roll,
    eventTitle: value.award,
    position: value.award.split("—")[0].trim(),
    domain: "House",
    issuedAt: value.issued,
    issuedBy: "House Council",
    status: "issued",
    note: "",
  }),
);

export function CertificateVerifier() {
  const { rows, loading } = useCollection<Certificate>("certificates");
  const [code, setCode] = useState("");
  const [result, setResult] = useState<Result>({ status: "idle" });

  const records = rows.length ? rows : FALLBACK;
  const samples = useMemo(() => records.slice(0, 2).map((row) => row.code), [records]);

  function check(raw: string) {
    const key = raw.trim().toUpperCase();
    if (!key) return;
    const record = records.find((row) => row.code.toUpperCase() === key);
    setCode(key);
    if (!record) {
      setResult({ status: "error", code: key });
      return;
    }
    setResult({
      status: record.status === "revoked" ? "revoked" : "ok",
      record,
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    check(code);
  }

  return (
    <section
      id="verify"
      aria-labelledby="verify-title"
      className="scroll-mt-32 rounded-3xl border-2 border-forest-base bg-white p-6 shadow-tactile"
    >
      <h2 id="verify-title" className="text-lg font-bold text-forest-dark">
        Instant certificate authenticator
      </h2>
      <p className="mb-4 mt-0.5 font-mono text-xs text-gray-500">
        {loading && !rows.length
          ? "Loading the council register…"
          : "Validate credentials issued by the Namdapha council"}
      </p>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <label htmlFor="cert-input" className="sr-only">
          Certificate ID
        </label>
        <input
          id="cert-input"
          type="text"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder="e.g. NAM-2026-GS09"
          autoComplete="off"
          spellCheck={false}
          className="field flex-1"
        />
        <button
          type="submit"
          className="btn shrink-0 border-forest-dark bg-forest-base px-4 py-2 text-xs text-sand-50 shadow-tactile-sm hover:bg-forest-900"
        >
          Verify
        </button>
      </form>

      <div aria-live="polite" className="mt-3">
        {result.status === "ok" ? (
          <div className="rounded-xl border-2 border-emerald-300 bg-emerald-50 p-3 font-mono text-[11px] leading-relaxed text-emerald-900">
            <p className="mb-1 flex items-center gap-1.5 font-bold">
              <BadgeCheck size={14} aria-hidden="true" />
              Verified record found
            </p>
            <p>Student: {result.record.studentName}</p>
            <p>Roll: {result.record.roll}</p>
            <p>Award: {result.record.eventTitle}</p>
            <p>Issued: {result.record.issuedAt}</p>
            <a
              href={`/verify/${result.record.code}`}
              className="mt-1.5 inline-block font-bold underline decoration-dotted underline-offset-4"
            >
              Open the full certificate →
            </a>
          </div>
        ) : null}

        {result.status === "revoked" ? (
          <div className="rounded-xl border-2 border-red-300 bg-red-50 p-3 font-mono text-[11px] leading-relaxed text-red-800">
            <p className="mb-1 flex items-center gap-1.5 font-bold">
              <ShieldAlert size={14} aria-hidden="true" />
              Certificate revoked
            </p>
            <p>
              {result.record.code} was issued to {result.record.studentName} but
              is no longer a valid credential. Contact the house council.
            </p>
          </div>
        ) : null}

        {result.status === "error" ? (
          <div className="rounded-xl border-2 border-red-300 bg-red-50 p-3 font-mono text-[11px] leading-relaxed text-red-800">
            <p className="mb-1 flex items-center gap-1.5 font-bold">
              <ShieldAlert size={14} aria-hidden="true" />
              Certificate not found
            </p>
            <p>
              No record matching &ldquo;{result.code}&rdquo;. Check the format:
              NAM-YYYY-XX00.
            </p>
          </div>
        ) : null}
      </div>

      <div className="mt-4 border-t border-gray-100 pt-3">
        <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-gray-500">
          Try a sample record
        </p>
        <div className="flex flex-wrap gap-2">
          {samples.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => check(sample)}
              className="rounded-md border border-forest-base/30 bg-sand-100 px-2 py-1 font-mono text-[10px] font-semibold text-forest-800 transition-colors hover:bg-sand-200"
            >
              {sample}
            </button>
          ))}
          {!samples.length ? (
            <span className="font-mono text-[10px] text-gray-500">
              No sample codes available.
            </span>
          ) : null}
        </div>
      </div>
    </section>
  );
}
