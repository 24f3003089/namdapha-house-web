import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Eye, Feather, Trees, Waves } from "lucide-react";
import { BIODIVERSITY, HOUSE } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

const SPECIES_ICONS = [Eye, Waves, Trees, Feather] as const;

export function EcosystemSection() {
  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-title"
      className="relative overflow-hidden border-b border-oxblood/50 bg-charcoal py-20 lg:py-28"
    >
      {/* Subtle deep oxblood ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-oxblood/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-ember/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Documentary Photography Stack */}
          <Reveal className="lg:col-span-6">
            <div className="relative grid grid-cols-12 gap-4">
              <div className="relative col-span-12 aspect-[16/10] overflow-hidden rounded-2xl border border-oxblood/70 shadow-tactile-lg">
                <Image
                  src="/images/namdapha-canopy-descent.jpg"
                  alt="Golden volumetric sunbeams piercing the misty evergreen canopy of Namdapha"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent"
                />
                <span className="absolute bottom-3.5 left-4 inline-flex items-center gap-1.5 rounded-full border border-saffron/30 bg-charcoal/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-saffron-soft backdrop-blur-md">
                  <Compass size={11} aria-hidden="true" />
                  {HOUSE.location}
                </span>
              </div>

              <div className="relative col-span-7 aspect-[16/10] overflow-hidden rounded-2xl border border-oxblood/60 shadow-tactile">
                <Image
                  src="/images/namdapha-arena-river.png"
                  alt="The winding Noa-Dihing river cutting through mossy boulders and warm mist"
                  fill
                  sizes="(max-width: 1024px) 60vw, 30vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="relative col-span-5 aspect-[16/10] overflow-hidden rounded-2xl border border-oxblood/60 shadow-tactile">
                <Image
                  src="/images/namdapha-essence.png"
                  alt="Close-up macro shot of rainforest life resting on a rain-soaked evergreen leaf"
                  fill
                  sizes="(max-width: 1024px) 40vw, 22vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </Reveal>

          {/* Narrative Copy */}
          <Reveal delay={90} className="space-y-6 lg:col-span-6 lg:pl-6">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">
              <span className="h-px w-8 bg-ember" aria-hidden="true" />
              01 · The Ecosystem
            </p>
            <h2
              id="ecosystem-title"
              className="font-display text-3xl font-bold leading-tight tracking-wide text-ivory sm:text-4xl lg:text-[2.65rem]"
            >
              Rooted in wild resilience.{" "}
              <span className="text-gold-sheen">Bound as one kutumba.</span>
            </h2>
            <p className="text-base leading-relaxed text-ivory/75">
              Spanning misty valley floor to snow-brushed peaks along the{" "}
              <span className="text-ivory">{HOUSE.hills}</span>, Namdapha National
              Park endures because every layer of the canopy sustains the next.
              Our student house mirrors that exact pact.
            </p>
            <p className="text-base leading-relaxed text-ivory/75">
              In a degree without a brick campus, we turn scattered laptops across
              32 states into a living commons — pairing freshers with mentors before
              Quiz 1, sharing annotated PYQs, rallying at Paradox, and showing up
              whenever someone needs a familiar voice.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/the-house"
                className="btn btn-stone px-6 py-3 text-xs uppercase tracking-[0.09em]"
              >
                Read full house lore
                <ArrowRight size={14} className="text-saffron" aria-hidden="true" />
              </Link>
              <span className="font-mono text-[11px] text-ivory/50">
                Founded {HOUSE.founded} · Changlang Heritage
              </span>
            </div>
          </Reveal>
        </div>

        {/* Subtle Biodiversity Lore Strip */}
        <Reveal delay={140}>
          <div className="mt-16 border-t border-oxblood/60 pt-10">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.22em] text-saffron-soft/80">
                Wild Heritage · Four Guardians of Namdapha
              </p>
              <p className="font-mono text-[10px] text-ivory/45">
                Namdapha National Park, Arunachal Pradesh
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {BIODIVERSITY.map((species, idx) => {
                const Icon = SPECIES_ICONS[idx] ?? Eye;
                return (
                  <div
                    key={species.name}
                    className="glass-charcoal glass-charcoal-interactive rounded-2xl p-5"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="grid h-9 w-9 place-items-center rounded-xl border border-saffron/25 bg-oxblood/30 text-saffron">
                        <Icon size={17} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ivory/45">
                        {species.tag}
                      </span>
                    </div>
                    <h3 className="font-display text-sm font-bold tracking-wide text-ivory">
                      {species.name}
                    </h3>
                    <p className="font-serif text-xs italic text-saffron-soft/80">
                      {species.scientific}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-ivory/65">
                      {species.note}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
