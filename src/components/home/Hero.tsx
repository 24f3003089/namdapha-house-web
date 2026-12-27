import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Box, Leaf } from "lucide-react";
import { HOUSE, STATS } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="texture-grid relative overflow-hidden border-b-2 border-forest-base/15 pb-16 pt-12 lg:pb-24 lg:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-6 lg:col-span-7">
            <Reveal eager>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-forest-950 bg-forest-base px-3 py-1 font-mono text-xs font-bold text-sand-100 shadow-tactile-sm">
                  <Leaf size={13} className="text-ochre-400" aria-hidden="true" />
                  Arunachal canopy spirit
                </span>
                <span className="rounded-full border border-amber-300 bg-amber-100 px-2.5 py-1 font-mono text-xs font-medium text-amber-900">
                  1 of 12 IITM BS houses
                </span>
              </div>
            </Reveal>

            <Reveal eager delay={70}>
              <h1
                id="hero-title"
                className="text-pretty text-4xl font-extrabold leading-[1.12] tracking-tight text-forest-dark sm:text-5xl lg:text-[3.125rem]"
              >
                <span className="block">Not just a house.</span>
                <span className="block font-serif font-normal italic text-forest-700">
                  A community that feels like home
                </span>
                <span className="block lg:inline">in a degree</span>{" "}
                <span className="block lg:inline">without a campus.</span>
              </h1>
            </Reveal>

            <Reveal eager delay={140}>
              <p className="max-w-2xl text-base leading-relaxed text-gray-700 sm:text-lg">
                Welcome to <strong className="font-semibold text-forest-dark">Namdapha House</strong>.
                While our classmates study scattered across 32 states and 14
                countries, we build friendships over 2 AM Discord debugs, local
                chai meetups, cricket rivalries and inter-house glory.
              </p>
            </Reveal>

            <Reveal eager delay={210}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/the-house"
                  className="btn w-full border-forest-dark bg-forest-base px-6 py-3.5 text-sm text-sand-50 shadow-tactile hover:bg-forest-900 sm:w-auto sm:text-base"
                >
                  Explore our house
                  <ArrowRight
                    size={16}
                    className="text-ochre-400"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/the-hub"
                  className="btn w-full border-forest-base bg-sand-card px-6 py-3.5 text-sm text-forest-dark shadow-tactile hover:bg-sand-100 sm:w-auto sm:text-base"
                >
                  <Box size={16} className="text-ochre-600" aria-hidden="true" />
                  The student hub
                </Link>
              </div>
            </Reveal>

            <Reveal eager delay={280}>
              <dl className="grid max-w-lg grid-cols-3 gap-4 border-t-2 border-forest-base/15 pt-4">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <dd className="font-mono text-2xl font-extrabold text-forest-dark sm:text-3xl">
                      {stat.value}
                    </dd>
                    <dt className="mt-0.5 font-mono text-[11px] text-gray-600">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal eager delay={180} className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-md px-2 pb-8 pt-8 sm:px-4">
              <div className="absolute -top-1 left-6 z-20 border border-forest-dark bg-ochre-400/95 px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-forest-dark shadow-sm stamp-l sm:left-10">
                EST. {HOUSE.founded} • CHANGLANG LORE
              </div>

              <div className="absolute -right-1 -top-6 z-0 hidden w-28 rotate-6 rounded-xl border-2 border-forest-dark bg-white p-1.5 shadow-tactile-sm sm:block">
                <div className="relative aspect-square overflow-hidden rounded-lg">
                  <Image
                    src="/images/namdapha-corridor.jpg"
                    alt=""
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </div>
              </div>

              <figure className="polaroid relative z-10 rounded-3xl border-2 border-forest-dark bg-white p-4 pb-6 shadow-tactile">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-forest-900/20 bg-sand-200 sm:aspect-square">
                  <Image
                    src="/images/namdapha-moments-celebration.jpg"
                    alt="Namdapha students celebrating together at a campus festival"
                    fill
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-4">
                    <span className="rounded-md border border-emerald-400/40 bg-forest-900/80 px-2.5 py-1 font-mono text-xs font-semibold text-white backdrop-blur-sm">
                      Paradox Youth Fest @ IIT Madras Campus
                    </span>
                  </div>
                </div>
                <figcaption className="mt-4 flex items-center justify-between gap-3 px-1">
                  <div>
                    <p className="font-hand text-2xl font-bold leading-tight text-forest-dark">
                      &ldquo;Where strangers become a clan.&rdquo;
                    </p>
                    <p className="font-mono text-[11px] text-gray-500">
                      From Google Meets to Insti grounds
                    </p>
                  </div>
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-forest-base bg-sand-100 font-mono text-xs font-bold text-forest-base"
                    aria-hidden="true"
                  >
                    NH
                  </span>
                </figcaption>
              </figure>

              <div className="relative z-20 -mt-4 ml-2 w-fit max-w-[230px] rounded-2xl border-2 border-forest-dark bg-sand-100 p-3 shadow-tactile-sm stamp-l sm:ml-0">
                <div className="flex items-center gap-2">
                  <span className="text-xl" aria-hidden="true">
                    🐆
                  </span>
                  <div>
                    <p className="text-xs font-bold leading-tight text-forest-dark">
                      Apex mascot
                    </p>
                    <p className="font-mono text-[10px] text-gray-600">
                      {HOUSE.mascot}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
