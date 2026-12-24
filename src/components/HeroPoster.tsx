/**
 * Light Pastel Aurora frosted glass SVG shield fallback.
 */
export function HeroPoster() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      <div
        className="absolute h-64 w-64 rounded-full blur-3xl opacity-45"
        style={{
          background: 'radial-gradient(circle, #c4b5fd 0%, #67e8f9 50%, transparent 74%)',
        }}
      />
      <svg
        viewBox="0 0 280 280"
        className="relative h-64 w-64 sm:h-72 sm:w-72"
        fill="none"
      >
        <ellipse cx="140" cy="142" rx="116" ry="38" transform="rotate(-18 140 142)" stroke="#0891b2" strokeWidth="1.5" strokeOpacity="0.65" />
        <ellipse cx="140" cy="140" rx="124" ry="44" transform="rotate(24 140 140)" stroke="#7c3aed" strokeWidth="1.25" strokeOpacity="0.58" />
        <ellipse cx="140" cy="140" rx="108" ry="32" transform="rotate(72 140 140)" stroke="#e11d48" strokeWidth="1" strokeOpacity="0.48" />
        <path
          d="M140 34L216 66V134C216 184 183 224 140 244C97 224 64 184 64 134V66L140 34Z"
          fill="rgba(255, 255, 255, 0.65)"
          stroke="#0891b2"
          strokeWidth="1.5"
          strokeOpacity="0.7"
          strokeLinejoin="round"
        />
        <polygon
          points="140,76 180,108 180,158 140,190 100,158 100,108"
          stroke="#7c3aed"
          strokeOpacity="0.48"
          strokeWidth="1"
        />
        <circle cx="242" cy="108" r="4.5" fill="#06b6d4" />
        <circle cx="40" cy="176" r="4" fill="#e11d48" />
        <circle cx="192" cy="48" r="3.5" fill="#d97706" />
        <circle cx="88" cy="222" r="3.5" fill="#059669" />
      </svg>
    </div>
  );
}
