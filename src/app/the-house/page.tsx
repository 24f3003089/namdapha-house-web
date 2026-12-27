import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Compass,
  Eye,
  Landmark,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { HOUSE, PILLARS, WHATSAPP_URL } from "@/content/site";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "The House",
  description:
    "The lore, mascot, pillars and council of Namdapha House — the IIT Madras BS Degree student house named after the Namdapha rainforest in Arunachal Pradesh.",
};

const ATTRIBUTES = [
  {
    title: "Eastern Himalayan lore",
    body: `Coordinates ${HOUSE.coords}. Our visual identity draws from evergreen alpine pines, misted valleys and raw, resilient topography.`,
    icon: Compass,
    tone: "bg-forest-100 text-forest-base",
  },
  {
    title: HOUSE.mascot,
    body: "Our house mascot. Agile, patient and capable of descending tree trunks headfirst — sharp intellect and adaptive grace under academic pressure.",
    icon: Eye,
    tone: "bg-amber-100 text-amber-800",
  },
  {
    title: "No student left behind",
    body: "Distance learning is gruelling. We pair freshers with senior mentors before Quiz 1, run exam bootcamps and take emergency doubt-clearing calls.",
    icon: ShieldCheck,
    tone: "bg-emerald-100 text-emerald-800",
  },
] as const;

export default function TheHousePage() {
  return (
    <div className="texture-grid pb-24 pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb current="The House" />

        <Reveal eager>
          <section
            aria-labelledby="house-title"
            className="mb-12 overflow-hidden rounded-3xl border-2 border-forest-base bg-sand-card shadow-tactile"
          >
            <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
              <div className="p-8 sm:p-12">
                <p className="inline-block rounded-full border border-forest-300 bg-forest-100 px-3 py-1 font-mono text-xs font-semibold text-forest-800">
                  Division 2.1 • Official house lore
                </p>
                <h1
                  id="house-title"
                  className="mt-4 text-4xl font-extrabold leading-tight text-forest-dark sm:text-5xl"
                >
                  The Forest of Ten Thousand Spirits
                </h1>
                <p className="mt-3 text-base leading-relaxed text-gray-700 sm:text-lg">
                  Named after the biodiversity hotspot of the Eastern Himalayas
                  in Changlang district, Arunachal Pradesh. In the dense canopy
                  of Namdapha, creatures thrive not by solitary dominance, but by
                  symbiotic collaboration.
                </p>

                <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-forest-base/25 bg-sand-100 px-2.5 py-1 text-forest-800">
                    <MapPin size={12} aria-hidden="true" />
                    {HOUSE.location}
                  </span>
                  <span className="rounded-lg border border-forest-base/25 bg-sand-100 px-2.5 py-1 text-forest-800">
                    {HOUSE.coords}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-forest-base/25 bg-sand-100 px-2.5 py-1 text-forest-800">
                    <CalendarDays size={12} aria-hidden="true" />
                    Est. {HOUSE.founded}
                  </span>
                </div>

                <Link
                  href="/the-legacy#council"
                  className="btn mt-7 border-forest-dark bg-forest-base px-5 py-3 text-sm text-sand-50 shadow-tactile hover:bg-forest-900"
                >
                  Meet the 2026 council
                  <ArrowRight
                    size={15}
                    className="text-ochre-400"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="relative min-h-[300px] border-t-2 border-forest-base lg:border-l-2 lg:border-t-0">
                <Image
                  src="/images/namdapha-house.jpg"
                  alt="Mist rolling over the forested hills of the Namdapha valley"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded border border-forest-dark bg-ochre-400/95 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-forest-dark stamp-l">
                  NAMDAPHA NATIONAL PARK
                </span>
              </div>
            </div>
          </section>
        </Reveal>

        <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ATTRIBUTES.map((attribute, index) => {
            const Icon = attribute.icon;
            return (
              <Reveal key={attribute.title} delay={index * 70}>
                <article className="h-full rounded-3xl border-2 border-forest-base bg-white p-6 shadow-tactile">
                  <span
                    className={`mb-4 grid h-12 w-12 place-items-center rounded-2xl ${attribute.tone}`}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h2 className="text-xl font-bold text-forest-dark">
                    {attribute.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {attribute.body}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <section
            aria-labelledby="pillars-title"
            className="mb-16 rounded-3xl border-2 border-forest-950 bg-forest-dark p-8 text-sand-50 sm:p-12"
          >
            <h2
              id="pillars-title"
              className="mb-8 text-center text-3xl font-extrabold"
            >
              The four house pillars
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="rounded-2xl border border-forest-700 bg-forest-900/60 p-5"
                >
                  <p className="mb-1 font-mono text-sm font-bold text-ochre-400">
                    {pillar.number}.
                  </p>
                  <h3 className="mb-2 text-lg font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-sand-300">
                    {pillar.blurb}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section
            aria-labelledby="legacy-link-title"
            className="mb-12 grid grid-cols-1 gap-6 rounded-3xl border-2 border-forest-base bg-white p-8 shadow-tactile md:grid-cols-[1fr_auto] md:items-center"
          >
            <div className="max-w-2xl">
              <p className="mb-1 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-forest-800">
                <Landmark size={15} aria-hidden="true" />
                Beyond the lore
              </p>
              <h2
                id="legacy-link-title"
                className="text-2xl font-bold text-forest-dark"
              >
                Councils, archives and regional chapters
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                The elected councils, the 2021–2026 archive and the ten city
                chapters now live together in The Legacy — so this page can stay
                about the forest, the mascot and the pillars.
              </p>
            </div>
            <Link
              href="/the-legacy"
              className="btn w-fit border-forest-dark bg-forest-base px-5 py-3 text-sm text-sand-50 shadow-tactile hover:bg-forest-900"
            >
              Open the legacy
              <ArrowRight size={15} className="text-ochre-400" aria-hidden="true" />
            </Link>
          </section>
        </Reveal>

        <Reveal>
          <section
            aria-labelledby="join-title"
            className="rounded-3xl border-2 border-forest-dark bg-ochre-400 p-8 text-forest-dark shadow-tactile sm:p-10"
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 id="join-title" className="text-2xl font-extrabold sm:text-3xl">
                  {HOUSE.members} leopards, one house.
                </h2>
                <p className="mt-2 text-sm leading-relaxed sm:text-base">
                  Join the WhatsApp community, find your regional chapter, and
                  keep the grade predictor open the night before every quiz.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/the-hub"
                  className="btn border-forest-dark bg-forest-base px-5 py-3 text-sm text-sand-50 shadow-tactile hover:bg-forest-900"
                >
                  Open the hub
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn border-forest-dark bg-sand-card px-5 py-3 text-sm text-forest-dark shadow-tactile hover:bg-sand-100"
                >
                  Join WhatsApp
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
