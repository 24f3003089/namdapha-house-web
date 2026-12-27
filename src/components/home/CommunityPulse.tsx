import { PULSE_UPDATES } from "@/content/site";

export function CommunityPulse() {
  const track = [...PULSE_UPDATES, ...PULSE_UPDATES];

  return (
    <section
      aria-label="Community pulse and announcements"
      className="relative overflow-hidden border-b border-oxblood/80 bg-[#26110e] py-3"
    >
      <div className="mx-auto flex max-w-[100vw] items-center">
        <div className="relative z-10 flex shrink-0 items-center gap-2 border-r border-oxblood bg-[#26110e] pl-4 pr-4 sm:pl-8">
          <span className="live-dot" aria-hidden="true" />
          <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-saffron">
            Pulse
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <div className="ticker items-center gap-10 whitespace-nowrap pl-8">
            {track.map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-3 font-mono text-[11.5px] text-ivory/85"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
