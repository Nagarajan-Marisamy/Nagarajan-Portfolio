import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export interface LightboxImage {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  width?: number;
  height?: number;
}

interface LightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export function Lightbox({ image, onClose }: LightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!image) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#060E1A]/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] flex flex-col rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[var(--border-subtle)]">
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-semibold text-[var(--text-primary)] truncate">
              {image.title}
            </h3>
            {image.subtitle && (
              <p className="text-xs text-[var(--text-muted)] truncate">{image.subtitle}</p>
            )}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="btn-press inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-accent)] shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-4 sm:p-6 flex items-center justify-center bg-[var(--bg-surface-elevated)]">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            decoding="async"
            className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain border border-[var(--border-subtle)] bg-white"
          />
        </div>
      </div>
    </div>
  );
}
