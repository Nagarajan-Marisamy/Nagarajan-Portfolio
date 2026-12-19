import { useRef, useState, type MouseEvent, type ReactNode } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  disabled?: boolean;
}

export function TiltCard({
  children,
  className = '',
  maxTilt = 6,
  disabled = false,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<{ transform: string; glareX: number; glareY: number; active: boolean }>({
    transform: 'perspective(900px) rotateX(0deg) rotateY(0deg)',
    glareX: 50,
    glareY: 50,
    active: false,
  });

  const isDisabled =
    disabled ||
    (typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        window.matchMedia('(pointer: coarse)').matches));

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isDisabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;
    setStyle({
      transform: `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`,
      glareX: px * 100,
      glareY: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setStyle({
      transform: 'perspective(900px) rotateX(0deg) rotateY(0deg)',
      glareX: 50,
      glareY: 50,
      active: false,
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`tilt-card relative overflow-hidden ${className}`}
      style={isDisabled ? undefined : { transform: style.transform }}
    >
      {children}
      {!isDisabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200"
          style={{
            opacity: style.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${style.glareX}% ${style.glareY}%, rgba(20, 184, 166, 0.11), transparent 65%)`,
          }}
        />
      )}
    </div>
  );
}
