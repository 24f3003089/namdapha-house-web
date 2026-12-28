import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HouseStory() {
  return (
    <section
      id="about"
      aria-labelledby="story-title"
      className="border-y border-border-dark bg-espresso py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative aspect-[1.7] w-full overflow-hidden rounded-[12px] border border-border-dark">
          <Image
            src="/images/namdapha-river.webp"
            alt="River and forested mountains in Namdapha National Park, Arunachal Pradesh"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="photo-grade object-cover"
          />
        </div>

        <div>
          <p className="inline-flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            <span className="h-[2px] w-8 bg-gold-300" aria-hidden="true" />
            Our house
          </p>
          <h2
            id="story-title"
            className="mt-4 font-display text-[clamp(1.875rem,3.2vw,2.5rem)] font-medium leading-tight tracking-tight text-ivory"
          >
            What&rsquo;s in a name?
          </h2>
          <p className="mt-4 max-w-[520px] text-[17px] leading-relaxed text-muted-dark">
            Our house takes its name from Namdapha National Park in Arunachal
            Pradesh. In the IIT Madras BS programme, our campus is spread across
            India. A study call before Quiz 1, a regional meetup or a rehearsal
            for Paradox is where we get to know each other.
          </p>
          <Link
            href="/the-house"
            className="mt-6 inline-flex items-center gap-2 border-b border-saffron pb-1.5 text-[15px] font-semibold text-saffron transition-colors hover:text-gold-300"
          >
            Read our story
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
