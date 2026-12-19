import { useEffect, useState } from 'react';

interface TypingLineProps {
  items: string[];
  staticFallback: string;
}

export function TypingLine({ items, staticFallback }: TypingLineProps) {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(items[0] ?? staticFallback);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const q = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = () => setReducedMotion(q.matches);
    q.addEventListener('change', handler);
    return () => q.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (reducedMotion || items.length === 0) return;

    const current = items[index % items.length];
    let delay = deleting ? 36 : 68;

    if (!deleting && text === current) {
      delay = 1800;
    } else if (deleting && text === '') {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (text === current) {
          setDeleting(true);
        } else {
          setText(current.slice(0, text.length + 1));
        }
      } else {
        if (text === '') {
          setDeleting(false);
          setIndex((i) => (i + 1) % items.length);
        } else {
          setText(current.slice(0, text.length - 1));
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, index, items, reducedMotion]);

  if (reducedMotion) {
    return (
      <span className="font-mono text-sm sm:text-base text-[var(--accent-strong)]">
        {staticFallback}
      </span>
    );
  }

  return (
    <span className="font-mono text-sm sm:text-base text-[var(--accent-strong)]" aria-live="off">
      <span className="sr-only">{staticFallback}</span>
      <span aria-hidden="true">
        {text}
        <span className="caret-blink ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.15em] bg-[var(--accent)]" />
      </span>
    </span>
  );
}
