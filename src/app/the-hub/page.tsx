import type { Metadata } from "next";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import {
  DOMAINS,
  HOUSE,
  PORTAL_URL,
  PROGRAMME_URL,
  SOCIALS,
  WHATSAPP_URL,
} from "@/content/site";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { GradePredictor } from "@/components/hub/GradePredictor";
import { CertificateVerifier } from "@/components/hub/CertificateVerifier";
import { VaultList } from "@/components/hub/VaultList";
import { ThreadFeed } from "@/components/hub/ThreadFeed";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "The Hub",
  description:
    "The Namdapha House student hub: an IITM BS grade predictor, certificate verifier, PYQ vault and community links for late-night study sprints.",
};

const SNAPSHOT = [
  { label: "Members", value: HOUSE.members },
  { label: "Activity communities", value: String(HOUSE.communities) },
  { label: "Events each year", value: HOUSE.events },
  { label: "Peer support", value: HOUSE.support },
] as const;

export default function TheHubPage() {
  return (
    <div className="texture-grid pb-24 pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb current="The Hub" />

        <Reveal eager>
          <header className="mb-10">
            <p className="inline-block rounded-full border border-blue-300 bg-blue-100 px-3 py-1 font-mono text-xs font-semibold text-blue-900">
              Division 2.2 • Tools, vault &amp; community
            </p>
            <h1 className="mt-2 text-4xl font-extrabold text-forest-dark sm:text-5xl">
              The Hub: 2 AM survival centre
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-gray-600 sm:text-base">
              Everything you need to survive graded assignments, work out the
              Quiz 2 target, and verify an event certificate.
            </p>
          </header>
        </Reveal>

        <div className="mb-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal eager delay={60}>
              <GradePredictor />
            </Reveal>
          </div>
          <div className="space-y-6 lg:col-span-5">
            <Reveal eager delay={120}>
              <CertificateVerifier />
            </Reveal>
            <Reveal eager delay={180}>
              <aside className="rounded-3xl border-2 border-forest-dark bg-forest-base p-6 text-sand-50 shadow-tactile">
                <h2 className="text-lg font-bold text-white">House snapshot</h2>
                <dl className="mt-4">
                  {SNAPSHOT.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-baseline justify-between border-b border-forest-800 py-2 last:border-b-0"
                    >
                      <dt className="font-mono text-[11px] text-sand-300">
                        {item.label}
                      </dt>
                      <dd className="font-mono text-sm font-bold text-ochre-400">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn mt-4 w-full border-ochre-600 bg-ochre-400 px-4 py-2.5 text-xs text-forest-dark shadow-tactile-amber hover:bg-ochre-500"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  Join the WhatsApp community
                </a>
              </aside>
            </Reveal>
          </div>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <VaultList />
            </Reveal>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <section
                aria-labelledby="links-title"
                className="rounded-3xl border-2 border-forest-base bg-white p-6 shadow-tactile"
              >
                <h2
                  id="links-title"
                  className="text-lg font-bold text-forest-dark"
                >
                  Official links
                </h2>
                <p className="mb-4 mt-0.5 font-mono text-xs text-gray-500">
                  The house portal, the degree programme and our channels
                </p>
                <ul className="space-y-2">
                  <li>
                    <a
                      href={PORTAL_URL}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center justify-between rounded-xl border border-gray-200 bg-sand-50 px-3 py-2.5 text-xs font-bold text-forest-dark transition-colors hover:bg-sand-100"
                    >
                      Namdapha official portal
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROGRAMME_URL}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center justify-between rounded-xl border border-gray-200 bg-sand-50 px-3 py-2.5 text-xs font-bold text-forest-dark transition-colors hover:bg-sand-100"
                    >
                      IITM BS Degree programme
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </li>
                  {SOCIALS.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="flex items-center justify-between rounded-xl border border-gray-200 bg-sand-50 px-3 py-2.5 text-xs font-bold text-forest-dark transition-colors hover:bg-sand-100"
                      >
                        Namdapha on {social.label}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>

            <Reveal>
              <div className="rounded-3xl border-2 border-forest-base bg-sand-100 p-6">
                <p className="font-hand text-2xl leading-tight text-forest-dark">
                  &ldquo;A low Quiz 1 score does not define your term.&rdquo;
                </p>
                <p className="mt-2 font-mono text-[11px] leading-relaxed text-gray-600">
                  Pillar 02 — Resilience. Recalculate the target, fix the weak
                  chapters, and show up for Quiz 2.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mb-8">
          <Reveal>
            <ThreadFeed />
          </Reveal>
        </div>

        <Reveal>
          <section
            aria-labelledby="communities-title"
            className="rounded-3xl border-2 border-forest-base bg-sand-card p-6 shadow-tactile sm:p-8"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2
                  id="communities-title"
                  className="text-2xl font-bold text-forest-dark"
                >
                  {HOUSE.communities} activity communities
                </h2>
                <p className="mt-0.5 font-mono text-xs text-gray-500">
                  Pick a domain, earn activity points, represent the house
                </p>
              </div>
              <a
                href={PORTAL_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-forest-700 underline decoration-dotted underline-offset-4 hover:text-forest-dark"
              >
                See the official list
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>

            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {DOMAINS.map((domain) => (
                <li
                  key={domain.name}
                  className="rounded-xl border border-gray-200 bg-sand-50 p-3"
                >
                  <p className="text-xs font-bold text-forest-dark">
                    {domain.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-gray-500">
                    {domain.focus}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
