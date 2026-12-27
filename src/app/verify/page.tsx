import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { CertificateVerifier } from "@/components/hub/CertificateVerifier";

export const metadata: Metadata = {
  title: "Verify a certificate",
  description:
    "Check any Namdapha House certificate code against the council register. Every issued award has a unique NAM-YYYY-XXXX code.",
};

export default function VerifyPage() {
  return (
    <div className="texture-grid pb-24 pt-10">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Breadcrumb current="Verify a certificate" />

        <header className="mb-8">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-100 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-900">
            <ShieldCheck size={12} aria-hidden="true" />
            Public register
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight text-forest-dark sm:text-5xl">
            Verify a Namdapha certificate
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-600 sm:text-base">
            Certificates carry a code in the format{" "}
            <span className="font-mono text-[0.8em] font-bold text-forest-800">
              NAM-YYYY-XXXX
            </span>
            . Enter it below to confirm the student, award and issue date. Codes
            are checked against the council register in real time.
          </p>
        </header>

        <CertificateVerifier />

        <section
          aria-labelledby="verify-help-title"
          className="mt-8 rounded-2xl border-2 border-forest-base/20 bg-sand-100 p-5"
        >
          <h2
            id="verify-help-title"
            className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-forest-800"
          >
            What the check proves
          </h2>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-gray-700">
            <li>• The code exists in the register and was issued by the house.</li>
            <li>• The student name, roll number, award and date match the record.</li>
            <li>
              • Revoked certificates are flagged — a revoked code is not a valid
              credential.
            </li>
          </ul>
          <p className="mt-3 font-mono text-[10px] leading-relaxed text-gray-600">
            Lost the code? Ask the domain lead who issued the award. The house
            does not publish a searchable list of student results.
          </p>
        </section>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/the-hub"
            className="btn border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm"
          >
            Back to the Hub
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <Link
            href="/the-arena"
            className="btn border-forest-base bg-white px-4 py-2.5 text-xs text-forest-dark shadow-tactile-sm hover:bg-sand-100"
          >
            See the Arena
          </Link>
        </div>
      </div>
    </div>
  );
}
