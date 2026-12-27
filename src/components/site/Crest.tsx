type CrestProps = {
  size?: number;
  className?: string;
  title?: string;
  /** Optional warm saffron halo for placing the purple crest inside dark hero/archway scenes. */
  halo?: boolean;
};

/**
 * Namdapha House Emblem — preserves the exclusive Original House Purple identity
 * untouched across all themes. Never recolor the purple emblem to orange/green;
 * frame it with dark stone and warm saffron lighting instead.
 *
 * If you drop the official raster logo at `public/images/namdapha-logo.png`,
 * swap this SVG render for `<img src="/images/namdapha-logo.png" ... />`.
 */
export function Crest({
  size = 40,
  className = "",
  title = "Namdapha House Emblem",
  halo = false,
}: CrestProps) {
  const height = Math.round((size * 132) / 120);

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height }}
    >
      {halo ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-full opacity-80 blur-xl"
          style={{
            background:
              "radial-gradient(circle, rgba(148,87,207,0.42) 0%, rgba(255,181,55,0.28) 46%, rgba(102,31,25,0) 74%)",
          }}
        />
      ) : null}
      <svg
        viewBox="0 0 120 132"
        width={size}
        height={height}
        className="relative drop-shadow-[0_4px_14px_rgba(24,15,13,0.7)]"
        role={title ? "img" : undefined}
        aria-label={title}
        aria-hidden={title ? undefined : true}
        focusable="false"
      >
        <defs>
          <linearGradient id="nhPurpleShield" x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stopColor="#8643c7" />
            <stop offset="52%" stopColor="#62279b" />
            <stop offset="100%" stopColor="#3c1464" />
          </linearGradient>
          <linearGradient id="nhRim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffe5ab" />
            <stop offset="50%" stopColor="#c9a5e8" />
            <stop offset="100%" stopColor="#ffb537" />
          </linearGradient>
        </defs>

        {/* Outer shield in Original House Purple with subtle luminous rim */}
        <path
          d="M60 4 112 20v38c0 30-21 52-52 66C29 110 8 88 8 58V20Z"
          fill="url(#nhPurpleShield)"
          stroke="url(#nhRim)"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Inner etched crest border */}
        <path
          d="M60 14 102 27v30c0 24.5-16.5 43-42 55.5C34.5 100 18 81.5 18 57V27Z"
          fill="none"
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />

        {/* Rising Himalayan sun above twin peaks */}
        <circle cx="60" cy="44" r="10.5" fill="#fff7fa" opacity="0.96" />
        <circle cx="60" cy="44" r="14.5" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />

        {/* Patkai / Mishmi mountain ridges */}
        <path
          d="M24 85 45 55l12 16 10-12 29 26Z"
          fill="#2d0f4a"
          stroke="#fff7fa"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Ridge highlight */}
        <path
          d="M45 55 57 71l-7 14-14-4Z"
          fill="rgba(255,255,255,0.14)"
        />
        <path
          d="M67 59 76 70l10 15H62Z"
          fill="rgba(255,255,255,0.1)"
        />

        {/* Flowing Noa-Dihing river ribbon */}
        <path
          d="M57 86c-6 4-10 8-3 13 6 4 11 7 4 12"
          fill="none"
          stroke="#fff7fa"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M36 96h12M72 96h12"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Subtle diamond crest pin at base */}
        <polygon points="60,113 63.5,117 60,121 56.5,117" fill="#fff7fa" opacity="0.88" />
      </svg>
    </span>
  );
}
