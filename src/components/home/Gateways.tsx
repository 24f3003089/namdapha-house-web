import Link from "next/link";
import { ArrowRight, Box, Shield } from "lucide-react";
import { GATEWAYS } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

const ICONS = { shield: Shield, box: Box } as const;

const DECOR = {
  forest: "bg-forest-100 group-hover:bg-forest-200",
  amber: "bg-amber-100 group-hover:bg-amber-200",
  blue: "bg-blue-100 group-hover:bg-blue-200",
} as const;

const DIVISION = {
  forest: "text-forest-700",
  amber: "text-amber-700",
  blue: "text-blue-700",
} as const;

export function Gateways() {
  return (
    <section
      aria-labelledby="gateways-title"
      className="texture-grid mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <p className="inline-block rounded-full border border-forest-300 bg-forest-100 px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-forest-700">
          Website blueprint &amp; divisions
        </p>
        <h2
          id="gateways-title"
          className="mt-3 text-3xl font-extrabold text-forest-dark sm:text-4xl"
        >
          Two dedicated wings of Namdapha
        </h2>
        <p className="mt-2 text-base text-gray-600">
          Kept cleanly separate so you never have to scroll through a data dump.
          Pick where you want to go.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {GATEWAYS.map((gateway, index) => {
          const Icon = ICONS[gateway.icon];
          return (
            <Reveal key={gateway.href} delay={index * 90}>
              <Link
                href={gateway.href}
                data-cursor-label="Enter"
                className="group relative block h-full overflow-hidden rounded-3xl border-2 border-forest-base bg-sand-card p-8 shadow-tactile transition-all duration-300 hover:-translate-y-0.5 hover:shadow-tactile-lg"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -mr-10 -mt-10 right-0 top-0 h-32 w-32 rounded-bl-full transition-colors ${DECOR[gateway.tone]}`}
                />
                <span className="relative grid h-12 w-12 place-items-center rounded-2xl border border-forest-dark bg-forest-base text-ochre-400 shadow-tactile-sm">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <p
                  className={`relative mt-6 font-mono text-xs font-bold ${DIVISION[gateway.tone]}`}
                >
                  {gateway.division}
                </p>
                <h3 className="relative mt-1 text-2xl font-bold text-forest-dark transition-colors group-hover:text-forest-700">
                  {gateway.title}
                </h3>
                <p className="relative mt-2 max-w-md text-sm leading-relaxed text-gray-600">
                  {gateway.blurb}
                </p>
                <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-bold text-forest-base">
                  {gateway.cta}
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
