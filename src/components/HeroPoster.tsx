interface HeroPosterProps {
  isDark: boolean;
}

/**
 * Static, zero-WebGL geometric shield poster rendered immediately before
 * the lazy 3D scene loads — and used permanently on mobile, reduced-motion,
 * or low-end devices.
 */
export function HeroPoster({ isDark }: HeroPosterProps) {
  const strokePrimary = isDark ? '#14B8A6' : '#0D9488';
  const strokeSecondary = isDark ? 'rgba(94, 234, 212, 0.25)' : 'rgba(13, 148, 136, 0.25)';
  const shieldFill = isDark ? 'rgba(15, 32, 56, 0.85)' : 'rgba(255, 255, 255, 0.9)';
  const facetFill = isDark ? 'rgba(20, 184, 166, 0.14)' : 'rgba(13, 148, 136, 0.12)';

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 rounded-full opacity-50 blur-3xl"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(20,184,166,0.22) 0%, rgba(10,22,40,0) 70%)'
            : 'radial-gradient(circle, rgba(13,148,136,0.18) 0%, rgba(246,248,251,0) 70%)',
        }}
      />
      <svg
        viewBox="0 0 280 280"
        className="relative h-64 w-64 sm:h-72 sm:w-72"
        fill="none"
      >
        <circle cx="140" cy="140" r="118" stroke={strokeSecondary} strokeWidth="1" strokeDasharray="6 8" />
        <circle cx="140" cy="140" r="96" stroke={strokeSecondary} strokeWidth="1" />
        <path
          d="M140 38L216 70V136C216 184.5 183.4 224.2 140 242C96.6 224.2 64 184.5 64 136V70L140 38Z"
          fill={shieldFill}
          stroke={strokePrimary}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M140 52L202 78V134C202 174 175.4 207.8 140 223.8V52Z"
          fill={facetFill}
        />
        <path
          d="M140 52L78 78V134C78 174 104.6 207.8 140 223.8"
          stroke={strokeSecondary}
          strokeWidth="1"
        />
        <path
          d="M118 139L133 154L165 120"
          stroke={strokePrimary}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="140" cy="38" r="3.5" fill={strokePrimary} />
        <circle cx="216" cy="70" r="3" fill={strokePrimary} />
        <circle cx="64" cy="70" r="3" fill={strokePrimary} />
        <circle cx="140" cy="242" r="3" fill={strokePrimary} />
      </svg>
    </div>
  );
}
