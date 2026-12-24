interface HeroPosterProps {
  isDark: boolean;
}

/**
 * Frosted spatial glass SVG shield fallback rendered before lazy 3D loads,
 * and used permanently on mobile, low end hardware, and reduced motion.
 */
export function HeroPoster({ isDark }: HeroPosterProps) {
  const accent = isDark ? '#2dd4bf' : '#0d9488';
  const blueRim = isDark ? '#38bdf8' : '#0284c7';
  const ring = isDark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.12)';
  const shieldFill = isDark ? 'rgba(30,41,59,0.52)' : 'rgba(255,255,255,0.72)';

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      <div
        className="absolute h-64 w-64 rounded-full blur-3xl opacity-45"
        style={{
          background: `radial-gradient(circle, ${accent} 0%, transparent 68%)`,
        }}
      />
      <svg
        viewBox="0 0 280 280"
        className="relative h-64 w-64 sm:h-72 sm:w-72"
        fill="none"
      >
        <ellipse cx="140" cy="142" rx="116" ry="38" transform="rotate(-18 140 142)" stroke={accent} strokeWidth="1.25" strokeOpacity="0.6" />
        <ellipse cx="140" cy="140" rx="124" ry="44" transform="rotate(24 140 140)" stroke={ring} strokeWidth="1" />
        <path
          d="M140 34L216 66V134C216 184 183 224 140 244C97 224 64 184 64 134V66L140 34Z"
          fill={shieldFill}
          stroke={accent}
          strokeWidth="1.4"
          strokeOpacity="0.7"
          strokeLinejoin="round"
        />
        <polygon
          points="140,76 180,108 180,158 140,190 100,158 100,108"
          stroke={blueRim}
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <circle cx="242" cy="108" r="4" fill={accent} />
        <circle cx="40" cy="176" r="3.5" fill={blueRim} />
      </svg>
    </div>
  );
}
