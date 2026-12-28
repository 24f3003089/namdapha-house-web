"use client";

import { useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertTriangle, BadgeCheck, Loader2, ShieldAlert, SearchX } from "lucide-react";
import { CERTIFICATES } from "@/content/site";
import { useCollection } from "@/lib/data/hooks";
import { maskRoll } from "@/lib/format";
import type { Certificate } from "@/lib/types";

type Result =
  | { status: "idle" }
  | { status: "loading"; code: string }
  | { status: "valid"; record: Certificate }
  | { status: "revoked"; record: Certificate }
  | { status: "not_found"; code: string }
  | { status: "error"; message: string };

const MAX_LOOKUPS_PER_WINDOW = 8;
const WINDOW_MS = 60_000;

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
  const lookupTimestamps = useRef<number[]>([]);

  const records = rows.length ? rows : FALLBACK;
  const samples = useMemo(() => records.slice(0, 2).map((row) => row.code), [records]);

  function check(raw: string) {
    const key = raw.trim().toUpperCase();
    if (!key) {
      setResult({
        status: "error",
        message: "Please enter a certificate code before verifying.",
      });
      return;
    }

    // Basic format guard
    if (!/^[A-Z0-9-]{4,32}$/.test(key)) {
      setResult({
        status: "error",
        message: "Invalid code format. Expected letters, numbers, and hyphens (e.g. NAM-2026-GS09).",
      });
      return;
    }

    // Client-side rate limiting window (server-side rate limit recommended in production API)
    const now = Date.now();
    lookupTimestamps.current = lookupTimestamps.current.filter(
      (ts) => now - ts < WINDOW_MS,
    );
    if (lookupTimestamps.current.length >= MAX_LOOKUPS_PER_WINDOW) {
      setResult({
        status: "error",
        message: `Too many lookups (${MAX_LOOKUPS_PER_WINDOW} per minute). Please wait a moment and try again.`,
      });
      return;
    }
    lookupTimestamps.current.push(now);

    setCode(key);
    setResult({ status: "loading", code: key });

    window.setTimeout(() => {
      try {
        const record = records.find((row) => row.code.toUpperCase() === key);
        if (!record) {
          setResult({ status: "not_found", code: key });
          return;
        }
        setResult({
          status: record.status === "revoked" ? "revoked" : "valid",
          record,
        });
      } catch {
        setResult({
          status: "error",
          message: "Unable to read the certificate register right now. Please try again shortly.",
        });
      }
    }, 280);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    check(code);
  }

  return (
    <section
      id="verify"
      aria-labelledby="verify-title"
      className="card-light scroll-mt-24"
    >
      <h2 id="verify-title" className="font-display text-2xl font-semibold text-espresso">
        Certificate lookup
      </h2>
      <p className="mt-1 text-sm text-espresso-muted">
        {loading && !rows.length
          ? "Syncing with the council register…"
          : "Enter a certificate ID to check whether it is valid, revoked, or not found."}
      </p>

      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="cert-input" className="field-label">
            Certificate code
          </label>
          <input
            id="cert-input"
            type="text"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="e.g. NAM-2026-GS09"
            autoComplete="off"
            spellCheck={false}
            className="field font-mono uppercase"
          />
        </div>
        <button
          type="submit"
          disabled={result.status === "loading"}
          className="btn btn-primary-light shrink-0"
        >
          {result.status === "loading" ? (
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
          ) : null}
          Verify code
        </button>
      </form>

      <div aria-live="polite" className="mt-5">
        {result.status === "loading" ? (
          <div className="flex items-center gap-2.5 rounded-[12px] border border-border-light bg-ivory p-4 text-sm text-espresso">
            <Loader2 size={18} className="animate-spin text-oxblood" aria-hidden="true" />
            <span>Checking register for <strong className="font-mono">{result.code}</strong>…</span>
          </div>
        ) : null}

        {result.status === "valid" ? (
          <div className="rounded-[12px] border border-emerald-700/35 bg-emerald-50 p-5 text-sm leading-relaxed text-emerald-950">
            <p className="mb-2 flex items-center gap-2 font-semibold text-emerald-900">
              <BadgeCheck size={18} aria-hidden="true" />
              Valid certificate found
            </p>
            <dl className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              <div><dt className="inline font-semibold">Recipient: </dt><dd className="inline">{result.record.studentName}</dd></div>
              <div><dt className="inline font-semibold">Roll (masked): </dt><dd className="inline font-mono">{maskRoll(result.record.roll)}</dd></div>
              <div><dt className="inline font-semibold">Award: </dt><dd className="inline">{result.record.eventTitle}</dd></div>
              <div><dt className="inline font-semibold">Issued: </dt><dd className="inline">{result.record.issuedAt}</dd></div>
            </dl>
            <Link
              href={`/verify/${result.record.code}`}
              className="mt-3 inline-block font-semibold text-emerald-900 underline underline-offset-4"
            >
              Open full certificate view →
            </Link>
          </div>
        ) : null}

        {result.status === "revoked" ? (
          <div className="rounded-[12px] border border-oxblood/45 bg-oxblood-50 p-5 text-sm leading-relaxed text-oxblood-900">
            <p className="mb-1.5 flex items-center gap-2 font-semibold text-oxblood-700">
              <ShieldAlert size={18} aria-hidden="true" />
              Certificate revoked
            </p>
            <p>
              Code <strong className="font-mono">{result.record.code}</strong> was
              issued to {result.record.studentName} but has been revoked and is no
              longer valid. Contact the house council for clarification.
            </p>
          </div>
        ) : null}

        {result.status === "not_found" ? (
          <div className="rounded-[12px] border border-gold-700/45 bg-gold-50 p-5 text-sm leading-relaxed text-espresso">
            <p className="mb-1.5 flex items-center gap-2 font-semibold text-oxblood-700">
              <SearchX size={18} aria-hidden="true" />
              Certificate not found
            </p>
            <p>
              No record matches <strong className="font-mono">{result.code}</strong>.
              Double-check the format (<span className="font-mono">NAM-YYYY-XX00</span>).
            </p>
          </div>
        ) : null}

        {result.status === "error" ? (
          <div
            role="alert"
            className="rounded-[12px] border border-oxblood bg-oxblood-50 p-5 text-sm leading-relaxed text-oxblood-900"
          >
            <p className="mb-1.5 flex items-center gap-2 font-semibold text-oxblood-700">
              <AlertTriangle size={18} aria-hidden="true" />
              Lookup error
            </p>
            <p>{result.message}</p>
          </div>
        ) : null}
      </div>

      <div className="mt-5 border-t border-border-light pt-4">
        <p className="mb-2 text-sm font-medium text-espresso-muted">
          Try a sample code (rate-limited to {MAX_LOOKUPS_PER_WINDOW} checks / min):
        </p>
        <div className="flex flex-wrap gap-2">
          {samples.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => check(sample)}
              className="chip-hit"
            >
              <span className="chip-pill bg-ivory font-mono text-xs text-espresso hover:bg-ivory-deep">
                {sample}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
