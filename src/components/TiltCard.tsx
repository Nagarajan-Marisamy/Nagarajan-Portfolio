import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  disabled?: boolean;
}

/**
 * Silky rAF throttled GPU 3D spatial tilt card with cursor specular glass sheen.
 * Preserves 3D depth (translateZ) for nested elevated layers without flattening.
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 4.5,
  disabled = false,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const targetRef = useRef({ rx: 0, ry: 0, x: 50, y: 50, active: 0 });
  const currentRef = useRef({ rx: 0, ry: 0, active: 0 });

  const isDisabled =
    disabled ||
    (typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        window.matchMedia('(pointer: coarse)').matches));

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const animate = () => {
    const el = ref.current;
    if (!el) {
      rafRef.current = 0;
      return;
    }

    const cur = currentRef.current;
    const tgt = targetRef.current;
    cur.rx += (tgt.rx - cur.rx) * 0.14;
    cur.ry += (tgt.ry - cur.ry) * 0.14;
    cur.active += (tgt.active - cur.active) * 0.14;

    el.style.transform = `perspective(1200px) rotateX(${cur.rx.toFixed(2)}deg) rotateY(${cur.ry.toFixed(2)}deg) translateZ(0)`;

    if (sheenRef.current) {
      sheenRef.current.style.opacity = cur.active.toFixed(3);
      sheenRef.current.style.background = `radial-gradient(420px circle at ${tgt.x.toFixed(1)}% ${tgt.y.toFixed(1)}%, var(--tilt-sheen), transparent 60%)`;
    }

    const settled =
      Math.abs(tgt.rx - cur.rx) < 0.02 &&
      Math.abs(tgt.ry - cur.ry) < 0.02 &&
      Math.abs(tgt.active - cur.active) < 0.01;

    rafRef.current = settled ? 0 : requestAnimationFrame(animate);
  };

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isDisabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    targetRef.current.ry = (px - 0.5) * maxTilt * 2;
    targetRef.current.rx = (0.5 - py) * maxTilt * 2;
    targetRef.current.x = px * 100;
    targetRef.current.y = py * 100;
    targetRef.current.active = 1;
    if (!rafRef.current) rafRef.current = requestAnimationFrame(animate);
  };

  const handleLeave = () => {
    targetRef.current.rx = 0;
    targetRef.current.ry = 0;
    targetRef.current.active = 0;
    if (!rafRef.current) rafRef.current = requestAnimationFrame(animate);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`tilt-card relative ${className}`}
    >
      {children}
      {!isDisabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <div
            ref={sheenRef}
            className="h-full w-full"
            style={{ opacity: 0 }}
          />
        </div>
      )}
    </div>
  );
}
