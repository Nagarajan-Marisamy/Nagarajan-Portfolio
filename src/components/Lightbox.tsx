import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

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
  items?: LightboxImage[];
  currentIndex?: number;
  onNavigate?: (index: number) => void;
  onClose: () => void;
}

export function Lightbox({
  image,
  items,
  currentIndex = 0,
  onNavigate,
  onClose,
}: LightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const hasGallery = Boolean(items && items.length > 1 && onNavigate);
  const activeImage = hasGallery && items ? items[currentIndex] ?? image : image;

  const goPrev = () => {
    if (!hasGallery || !items || !onNavigate) return;
    onNavigate((currentIndex - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (!hasGallery || !items || !onNavigate) return;
    onNavigate((currentIndex + 1) % items.length);
  };

  useEffect(() => {
    if (!activeImage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasGallery && items && onNavigate) {
        if (e.key === 'ArrowLeft') {
          onNavigate((currentIndex - 1 + items.length) % items.length);
        } else if (e.key === 'ArrowRight') {
          onNavigate((currentIndex + 1) % items.length);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeImage, currentIndex, hasGallery, items, onClose, onNavigate]);

  if (!activeImage) return null;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!hasGallery || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX !== 'number') return;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta > 0) goPrev();
      else goNext();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeImage.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#060E1A]/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] flex flex-col rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[var(--border-subtle)]">
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-semibold text-[var(--text-primary)] truncate">
              {activeImage.title}
            </h3>
            {activeImage.subtitle && (
              <p className="text-xs text-[var(--text-muted)] truncate">{activeImage.subtitle}</p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {hasGallery && items && (
              <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                {currentIndex + 1} / {items.length}
              </span>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="btn-press inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-accent)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 overflow-auto p-4 sm:p-6 flex items-center justify-center bg-[var(--bg-surface-elevated)]">
          {hasGallery && (
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="btn-press absolute left-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 text-[var(--text-primary)] shadow-md hover:border-[var(--border-accent)] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          <img
            src={activeImage.src}
            alt={activeImage.alt}
            width={activeImage.width}
            height={activeImage.height}
            decoding="async"
            className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain border border-[var(--border-subtle)] bg-white"
          />

          {hasGallery && (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="btn-press absolute right-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 text-[var(--text-primary)] shadow-md hover:border-[var(--border-accent)] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
