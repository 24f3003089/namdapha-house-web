"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Compass, Flame, Users } from "lucide-react";
import { HOUSE } from "@/content/site";
import { Crest } from "@/components/site/Crest";
import { EmberCanvas } from "@/components/fx/EmberCanvas";

const HERO_METRICS = [
  { value: HOUSE.members, label: "Students nationwide" },
  { value: String(HOUSE.communities), label: "Active communities" },
  { value: HOUSE.events, label: "Annual events" },
  { value: "10", label: "City chapters" },
] as const;

export function HomeHero() {
  const reduced = useReducedMotion();

  return (
    <section
      aria-labelledby="home-hero-title"
      className="relative isolate flex min-h-[88vh] flex-col justify-between overflow-hidden border-b border-oxblood/70 bg-charcoal"
    >
      {/* Photorealistic Namdapha valley backdrop with gentle Ken Burns drift */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src="/images/namdapha-transition.png"
          alt="Golden sunrise pouring across the misty Patkai hills and Noa-Dihing river in Namdapha National Park"
          fill
          priority
          sizes="100vw"
          quality={90}
          className="animate-ken-burns object-cover object-center brightness-[0.72] contrast-[1.08]"
        />
      </div>

      {/* Oxblood & Volcanic Charcoal cinematic vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(24,15,13,0.92) 0%, rgba(24,15,13,0.68) 46%, rgba(102,31,25,0.28) 78%, rgba(24,15,13,0.72) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-charcoal via-charcoal/70 to-transparent"
      />

      {/* Lightweight floating golden ember / spore particles */}
      <EmberCanvas count={36} className="absolute inset-0 h-full w-full" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-saffron/40 bg-charcoal/70 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-saffron backdrop-blur-md">
                <Flame size={13} className="text-ember" aria-hidden="true" />
                Namdapha · {HOUSE.subbrand}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-oxblood bg-oxblood/35 px-3 py-1.5 font-mono text-[11px] text-ivory/85 backdrop-blur-md">
                <Compass size={12} className="text-saffron-soft" aria-hidden="true" />
                {HOUSE.coords}
              </span>
            </motion.div>

            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1
                id="home-hero-title"
                className="text-balance font-display text-5xl font-bold leading-[1.04] tracking-[0.06em] sm:text-6xl lg:text-[4.65rem]"
              >
                <span className="text-gold-emboss block">NAMDAPHA</span>
                <span className="mt-2 block font-serif text-3xl font-normal italic tracking-normal text-ivory sm:text-4xl lg:text-[2.85rem]">
                  Different roots. One family.
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={reduced ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg"
            >
              One of twelve student houses of the{" "}
              <strong className="font-semibold text-ivory">
                IIT Madras BS Degree Programme
              </strong>
              . Forged in the spirit of Arunachal&apos;s misty Eastern Himalayas —
              where learners across India meet for late-night study pods, Paradox
              glory, and lifelong camaraderie.
            </motion.p>

            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <Link
                href="/resources"
                className="btn btn-ember group px-7 py-3.5 text-sm uppercase tracking-[0.07em]"
              >
                Student Resources
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/council"
                className="btn btn-stone px-7 py-3.5 text-sm uppercase tracking-[0.07em]"
              >
                <Users size={15} className="text-saffron" aria-hidden="true" />
                Meet the Council
              </Link>
            </motion.div>
          </div>

          {/* Right: Subtle Stone-Framed Purple Crest Relic */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="hidden flex-col items-center lg:col-span-4 lg:flex"
          >
            <div className="glass-charcoal relative flex w-full max-w-[290px] flex-col items-center rounded-3xl p-7 text-center">
              <span
                aria-hidden="true"
                className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-saffron/70 to-transparent"
              />
              <Crest size={84} halo title="Original Purple Namdapha House Emblem" />
              <p className="mt-5 font-display text-xs font-semibold tracking-[0.38em] text-saffron">
                EST. {HOUSE.founded}
              </p>
              <p className="mt-1.5 font-serif text-xl italic text-ivory">
                The Clouded Leopard House
              </p>
              <p className="mt-2 font-mono text-[10.5px] leading-relaxed text-ivory/55">
                {HOUSE.hills} · {HOUSE.river}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Metrics Strip */}
      <div className="relative z-10 border-t border-oxblood/60 bg-charcoal/70 backdrop-blur-md">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-oxblood/40 px-4 sm:grid-cols-4 sm:divide-y-0 sm:px-6 lg:px-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="px-4 py-5 text-center sm:px-6">
              <dd className="font-display text-2xl font-bold tracking-wider text-saffron sm:text-3xl">
                {metric.value}
              </dd>
              <dt className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ivory/65">
                {metric.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
