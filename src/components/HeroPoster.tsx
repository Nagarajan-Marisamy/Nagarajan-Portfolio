/**
 * Vibrant Aurora frosted glass SVG shield fallback rendered before lazy 3D loads,
 * and used permanently on mobile, low end hardware, and reduced motion.
 */
export function HeroPoster() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      <div
        className="absolute h-64 w-64 rounded-full blur-3xl opacity-50"
        style={{
          background: 'radial-gradient(circle, #a855f7 0%, #22d3ee 48%, transparent 72%)',
        }}
      />
      <svg
        viewBox="0 0 280 280"
        className="relative h-64 w-64 sm:h-72 sm:w-72"
        fill="none"
      >
        <ellipse cx="140" cy="142" rx="116" ry="38" transform="rotate(-18 140 142)" stroke="#22d3ee" strokeWidth="1.5" strokeOpacity="0.78" />
        <ellipse cx="140" cy="140" rx="124" ry="44" transform="rotate(24 140 140)" stroke="#c084fc" strokeWidth="1.25" strokeOpacity="0.72" />
        <ellipse cx="140" cy="140" rx="108" ry="32" transform="rotate(72 140 140)" stroke="#fb7185" strokeWidth="1" strokeOpacity="0.6" />
        <path
          d="M140 34L216 66V134C216 184 183 224 140 244C97 224 64 184 64 134V66L140 34Z"
          fill="rgba(30, 27, 75, 0.56)"
          stroke="#67e8f9"
          strokeWidth="1.5"
          strokeOpacity="0.82"
          strokeLinejoin="round"
        />
        <polygon
          points="140,76 180,108 180,158 140,190 100,158 100,108"
          stroke="#c084fc"
          strokeOpacity="0.58"
          strokeWidth="1"
        />
        <circle cx="242" cy="108" r="4.5" fill="#22d3ee" />
        <circle cx="40" cy="176" r="4" fill="#fb7185" />
        <circle cx="192" cy="48" r="3.5" fill="#fbbf24" />
        <circle cx="88" cy="222" r="3.5" fill="#34d399" />
      </svg>
    </div>
  );
}
