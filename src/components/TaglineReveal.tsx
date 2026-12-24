import { useEffect, useMemo, useRef, useState } from 'react';

interface TaglineRevealProps {
  text: string;
}

/**
 * Mandatory B11 tagline reveal section.
 * Each word transitions individually from subtle muted opacity (0.26)
 * to full text color in reading order via a single rAF throttled scroll listener.
 * Renders at full opacity immediately under prefers-reduced-motion.
 */
export function TaglineReveal({ text }: TaglineRevealProps) {
  const containerRef = useRef<HTMLElement>(null);
  const words = useMemo(() => text.split(' ').filter(Boolean), [text]);
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [progress, setProgress] = useState(() => (reduced ? 1 : 0));

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => {
      setReduced(query.matches);
      if (query.matches) setProgress(1);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.28;
      const raw = (start - rect.top) / (start - end);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reduced]);

  return (
    <section
      ref={containerRef}
      aria-label="Engineering philosophy"
      className="py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[680px]">
          <p className="heading-2" style={{ textWrap: 'balance' }}>
            {words.map((word, index) => {
              const wordStart = index / Math.max(words.length, 1);
              const lit = reduced || progress >= wordStart;
              const palette = ['#f8fafc', '#67e8f9', '#d8b4fe', '#fda4af', '#6ee7b7'];
              const color = palette[index % palette.length];
              return (
                <span
                  key={`${word}-${index}`}
                  className="inline-block transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ opacity: lit ? 1 : 0.24, color: lit ? color : '#9aa6cc' }}
                >
                  {word}
                  {index < words.length - 1 ? '\u00A0' : ''}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
