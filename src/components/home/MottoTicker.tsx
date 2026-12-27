import { HOUSE } from "@/content/site";

const PHRASE = [
  HOUSE.motto,
  "NAMDAPHA HOUSE",
  "IIT MADRAS BS DEGREE",
  HOUSE.location.toUpperCase(),
];

function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {PHRASE.map((phrase, index) => (
        <span key={`${phrase}-${index}`} className="flex items-center">
          <span className="px-6 font-mono text-[11px] font-semibold uppercase tracking-[0.28em]">
            {phrase}
          </span>
          <span className="text-ochre-400" aria-hidden="true">
            ✳
          </span>
        </span>
      ))}
    </div>
  );
}

export function MottoTicker() {
  return (
    <div className="overflow-hidden border-b-2 border-forest-dark bg-forest-base py-2.5 text-sand-100">
      <div className="ticker">
        <Group />
        <Group hidden />
      </div>
    </div>
  );
}
