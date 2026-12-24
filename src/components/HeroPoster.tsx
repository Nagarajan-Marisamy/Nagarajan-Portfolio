interface HeroPosterProps {
  isDark: boolean;
}

/**
 * Flat architectural SVG shield fallback rendered before lazy 3D initializes,
 * and used permanently on mobile, low end hardware, and reduced motion.
 */
export function HeroPoster({ isDark }: HeroPosterProps) {
  const strokeAccent = isDark ? '#14b8a6' : '#0d9488';
  const strokeHairline = isDark ? '#313131' : '#d4d4d4';
  const shieldFill = isDark ? '#181818' : '#f7f7f7';

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      <svg
        viewBox="0 0 280 280"
        className="relative h-64 w-64 sm:h-72 sm:w-72"
        fill="none"
      >
        <circle cx="140" cy="140" r="120" stroke={strokeHairline} strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="140" cy="140" r="98" stroke={strokeHairline} strokeWidth="1" />
        <path
          d="M140 36L216 68V134C216 184 183 224 140 242C97 224 64 184 64 134V68L140 36Z"
          fill={shieldFill}
          stroke={strokeAccent}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <polygon
          points="140,78 178,108 178,156 140,186 102,156 102,108"
          stroke={strokeHairline}
          strokeWidth="1"
        />
        <path
          d="M118 138L133 153L164 119"
          stroke={strokeAccent}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
