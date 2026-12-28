import Image from "next/image";

type CrestProps = {
  size?: number;
  className?: string;
  title?: string;
  /** Optional warm saffron & purple halo for placing the logo inside dark hero/portal scenes. */
  halo?: boolean;
};

/**
 * Official Namdapha House Emblem (`/images/namdapha-logo.webp`).
 * Preserves the original purple crest completely untouched across all themes.
 */
export function Crest({
  size = 40,
  className = "",
  title = "Namdapha House Emblem",
  halo = false,
}: CrestProps) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {halo ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-full opacity-75 blur-xl"
          style={{
            background:
              "radial-gradient(circle, rgba(148,87,207,0.45) 0%, rgba(255,181,55,0.22) 52%, rgba(24,15,13,0) 76%)",
          }}
        />
      ) : null}
      <Image
        src="/images/namdapha-logo.webp"
        alt={title}
        width={size}
        height={size}
        aria-hidden={title ? undefined : true}
        unoptimized
        className="relative h-full w-full object-contain drop-shadow-[0_4px_14px_rgba(24,15,13,0.75)]"
      />
    </span>
  );
}
