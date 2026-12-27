import Image from "next/image";
import { Camera } from "lucide-react";
import { CHRONICLES } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

const TAG_TONE = {
  amber: "bg-amber-400 text-forest-dark",
  forest:
    "border border-forest-600 bg-forest-dark/85 text-sand-50 backdrop-blur-sm",
  neutral: "border border-forest-dark bg-sand-card text-forest-dark",
} as const;

export function Chronicles() {
  return (
    <section
      aria-labelledby="chronicles-title"
      className="border-b-2 border-forest-base/15 bg-sand-100/70 py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-1 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-forest-800">
              <Camera size={15} aria-hidden="true" />
              Namdapha chronicles
            </p>
            <h2
              id="chronicles-title"
              className="text-3xl font-extrabold text-forest-dark sm:text-4xl"
            >
              Life as a Namdapha Leopard
            </h2>
            <p className="mt-1 max-w-xl text-sm text-gray-600 sm:text-base">
              From 3 AM Discord project sprints to offline city chai meetups,
              here is what our house actually looks and feels like.
            </p>
          </div>
          <p className="w-fit rounded-lg border border-forest-base/30 bg-sand-card px-3 py-1.5 font-mono text-xs font-semibold text-forest-800">
            Curated from community submissions
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CHRONICLES.map((chronicle, index) => (
            <Reveal key={chronicle.title} delay={index * 70}>
              <article className="group h-full rounded-3xl border-2 border-forest-dark bg-white p-3 shadow-tactile transition-all duration-300 hover:-translate-y-0.5 hover:shadow-tactile-lg">
                <div className="relative h-56 overflow-hidden rounded-2xl sm:h-60">
                  <Image
                    src={chronicle.image}
                    alt={chronicle.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 300px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className={`absolute left-3 top-3 rounded px-2 py-0.5 font-mono text-[10px] font-bold ${TAG_TONE[chronicle.tone]}`}
                  >
                    {chronicle.tag}
                  </span>
                </div>
                <div className="mt-3 px-1">
                  <h3 className="text-sm font-bold text-forest-dark">
                    {chronicle.title}
                  </h3>
                  <p className="mt-0.5 font-hand text-lg leading-snug text-gray-600">
                    &ldquo;{chronicle.caption}&rdquo;
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
