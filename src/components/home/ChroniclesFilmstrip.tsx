import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GALLERY, HOUSE, WHATSAPP_URL } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { EmberCanvas } from "@/components/fx/EmberCanvas";

export function ChroniclesFilmstrip() {
  return (
    <>
      <section
        aria-labelledby="chronicles-title"
        className="border-b border-oxblood/50 bg-charcoal py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">
                <span className="h-px w-8 bg-ember" aria-hidden="true" />
                04 · Stories in Motion
              </p>
              <h2
                id="chronicles-title"
                className="mt-2 font-display text-3xl font-bold tracking-wide text-ivory sm:text-4xl"
              >
                Field log &amp; moments
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-ivory/55">
              From Paradox evenings at IIT Madras to monsoon ridge treks and 2 AM
              study calls.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY.map((item, idx) => (
              <Reveal key={item.caption} delay={idx * 60}>
                <figure className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-oxblood/60 bg-charcoal-soft">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent transition-opacity duration-300 group-hover:opacity-95"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                    <div>
                      <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-saffron">
                        {item.stamp}
                      </span>
                      <p className="mt-0.5 text-sm font-semibold text-ivory">
                        {item.caption}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Campfire Call to Action */}
      <section
        aria-labelledby="join-campfire-title"
        className="relative isolate overflow-hidden bg-charcoal py-24 lg:py-32"
      >
        <Image
          src="/images/namdapha-moments-campfire.png"
          alt="Students gathered around a warm campfire overlooking misty Eastern Himalayan ridges at sunset"
          fill
          sizes="100vw"
          className="object-cover object-center brightness-[0.58]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/45 to-charcoal/85"
        />
        <EmberCanvas count={28} className="absolute inset-0 h-full w-full" />

        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-saffron">
            {HOUSE.subbrand} · {HOUSE.members} Members
          </p>
          <h2
            id="join-campfire-title"
            className="text-gold-emboss mt-3 font-display text-4xl font-bold tracking-[0.06em] sm:text-5xl"
          >
            Join the Kutumba
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-serif text-xl italic text-ivory/90 sm:text-2xl">
            &ldquo;{HOUSE.tagline}&rdquo;
          </p>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ivory/75">
            Pull up a seat by the fire. Open the academic library, join your
            regional chapter, and write the next chapter of Namdapha House.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-ember px-7 py-3.5 text-sm uppercase tracking-[0.08em]"
            >
              Join WhatsApp Community
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <Link
              href="/resources"
              className="btn btn-stone px-7 py-3.5 text-sm uppercase tracking-[0.08em]"
            >
              Open Resources
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
