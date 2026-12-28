import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { CertificateVerifier } from "@/components/hub/CertificateVerifier";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Verify a certificate",
  description:
    "Check any Namdapha House certificate code against the council register. Every issued award carries a unique NAM-YYYY-XXXX code.",
  alternates: { canonical: "/verify" },
  openGraph: {
    title: "Verify a certificate | Namdapha House",
    description: "Validate Namdapha House certificate codes against the register.",
    url: `${SITE_URL}/verify`,
  },
  robots: { index: false, follow: false },
};

export default function VerifyPage() {
  return (
    <div className="surface-ivory min-h-screen py-14 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <header className="mb-8">
          <span className="tag border border-oxblood-200 bg-oxblood-50 text-oxblood-700">
            <ShieldCheck size={13} aria-hidden="true" />
            Public register
          </span>
          <h1 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.25rem)] font-medium leading-tight text-espresso">
            Verify a Namdapha certificate
          </h1>
          <p className="mt-2 max-w-xl text-[16px] leading-relaxed text-espresso-muted">
            Certificates carry a unique code formatted as{" "}
            <span className="font-mono font-semibold text-espresso">
              NAM-YYYY-XXXX
            </span>
            . Roll numbers are masked on public results.
          </p>
        </header>

        <CertificateVerifier />

        <section
          aria-labelledby="verify-help-title"
          className="card-light mt-6 bg-ivory-soft"
        >
          <h2
            id="verify-help-title"
            className="text-sm font-semibold uppercase tracking-wider text-oxblood-700"
          >
            Verification states
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-espresso">
            <li>• <strong>Loading:</strong> Checking the register for your code.</li>
            <li>• <strong>Valid:</strong> Confirmed code with masked roll number and award details.</li>
            <li>• <strong>Revoked:</strong> Code existed but is no longer valid.</li>
            <li>• <strong>Not found:</strong> No matching record for that code.</li>
            <li>• <strong>Error / rate limit:</strong> Invalid format, network failure, or too many checks per minute.</li>
          </ul>
        </section>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/resources" className="btn btn-primary-light">
            Back to Resources
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link href="/events" className="btn btn-secondary-light">
            View Events
          </Link>
        </div>
      </div>
    </div>
  );
}
