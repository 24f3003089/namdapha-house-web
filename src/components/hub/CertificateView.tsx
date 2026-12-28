"use client";

import Link from "next/link";
import { ArrowLeft, BadgeCheck, Printer, ShieldAlert } from "lucide-react";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { Crest } from "@/components/site/Crest";
import { useDoc } from "@/lib/data/hooks";
import { CERTIFICATES, HOUSE } from "@/content/site";
import { formatDate, maskRoll } from "@/lib/format";
import type { Certificate } from "@/lib/types";

const STATIC: Record<string, Certificate> = Object.fromEntries(
  Object.entries(CERTIFICATES).map(([code, value]) => [
    code,
    {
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
    } satisfies Certificate,
  ]),
);

export function CertificateView({ code }: { code: string }) {
  const { data, loading } = useDoc<Certificate>("certificates", code);
  const record = data ?? STATIC[code] ?? null;

  if (loading && !record) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 font-mono text-xs text-gray-500">
        Checking the register…
      </div>
    );
  }

  if (!record) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <Breadcrumb current="Certificate lookup" />
        <div className="rounded-3xl border-2 border-red-300 bg-red-50 p-8 shadow-tactile">
          <span className="grid h-12 w-12 place-items-center rounded-xl border-2 border-red-400 bg-white text-red-700">
            <ShieldAlert size={24} aria-hidden="true" />
          </span>
          <h1 className="mt-4 font-serif text-3xl text-red-900">
            No certificate found
          </h1>
          <p className="mt-2 font-mono text-[11px] leading-relaxed text-red-800">
            The code <strong>{code || "(empty)"}</strong> is not in the Namdapha
            register. Check for typos — codes look like NAM-2026-AB12.
          </p>
          <Link
            href="/verify"
            className="btn mt-5 border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Try another code
          </Link>
        </div>
      </div>
    );
  }

  const revoked = record.status === "revoked";

  return (
    <div className="texture-grid pb-20 pt-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="no-print">
          <Breadcrumb current="Certificate lookup" />
        </div>

        <div
          className={`mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 p-4 ${
            revoked
              ? "border-red-300 bg-red-50 text-red-900"
              : "border-emerald-300 bg-emerald-50 text-emerald-900"
          }`}
        >
          <p className="flex items-center gap-2 font-mono text-[11px] font-bold">
            {revoked ? (
              <ShieldAlert size={15} aria-hidden="true" />
            ) : (
              <BadgeCheck size={15} aria-hidden="true" />
            )}
            {revoked
              ? "This certificate has been revoked and is not a valid credential."
              : "Verified record — issued by Namdapha House."}
          </p>
          <div className="no-print flex gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn border-forest-dark bg-white px-3 py-2 text-[11px] text-forest-dark shadow-tactile-sm"
            >
              <Printer size={13} aria-hidden="true" />
              Print
            </button>
            <Link
              href="/verify"
              className="btn border-forest-base bg-white px-3 py-2 text-[11px] text-forest-dark shadow-tactile-sm"
            >
              Another code
            </Link>
          </div>
        </div>

        <article className="certificate-sheet overflow-hidden rounded-2xl border-[3px] border-forest-dark bg-[#fffdf8] p-6 shadow-tactile sm:p-10">
          <div className="flex items-center justify-between gap-4 border-b-2 border-forest-dark/15 pb-5">
            <div className="flex items-center gap-3">
              <Crest size={44} />
              <div>
                <p className="font-serif text-xl leading-none text-forest-dark">
                  {HOUSE.name}
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-gray-500">
                  {HOUSE.programme}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-gray-500">
                Certificate code
              </p>
              <p className="font-mono text-xs font-bold text-forest-dark">
                {record.code}
              </p>
            </div>
          </div>

          <div className="py-10 text-center">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.32em] text-ochre-600">
              Certificate of achievement
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-none text-forest-dark sm:text-6xl">
              {record.studentName}
            </h1>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-gray-600">
              Roll number{" "}
              <span className="font-mono text-[0.85em] font-bold text-espresso">
                {maskRoll(record.roll)}
              </span>{" "}
              is recognised for
            </p>
            <p className="mt-2 font-serif text-2xl italic leading-snug text-forest-800 sm:text-3xl">
              {record.eventTitle}
            </p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-ochre-500/40 bg-ochre-400/20 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-forest-dark">
              {record.position}
              {record.domain && record.domain !== "House"
                ? ` · ${record.domain}`
                : ""}
            </p>
          </div>

          <div className="grid grid-cols-2 items-end gap-6 border-t-2 border-forest-dark/15 pt-6 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-gray-500">
                Issued on
              </p>
              <p className="mt-1 font-mono text-xs font-bold text-forest-dark">
                {formatDate(record.issuedAt)}
              </p>
            </div>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-gray-500">
                Issued by
              </p>
              <p className="mt-1 font-mono text-xs font-bold text-forest-dark">
                {record.issuedBy || "Namdapha House Council"}
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1 sm:text-right">
              <p className="font-hand text-2xl leading-none text-forest-800">
                Namdapha
              </p>
              <p className="mt-1 border-t border-forest-dark/30 pt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-gray-500">
                House Council
              </p>
            </div>
          </div>

          <p className="mt-6 text-center font-mono text-[9px] leading-relaxed text-gray-500">
            Verify this certificate at /verify/{record.code} · {HOUSE.motto}
          </p>
        </article>

        <p className="no-print mt-4 text-center font-mono text-[10px] leading-relaxed text-gray-500">
          Print or save as PDF from the browser dialog. The public verify link is
          permanent unless the certificate is revoked.
        </p>
      </div>
    </div>
  );
}
