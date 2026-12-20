import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Award, ExternalLink, Maximize2 } from 'lucide-react';
import {
  CERTIFICATE_CATEGORIES,
  portfolio,
  type CertificateCategory,
} from '../data/portfolio';
import { Lightbox, type LightboxImage } from '../components/Lightbox';

export function CertificatesPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | CertificateCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filtered =
    activeCategory === 'All'
      ? portfolio.certificates
      : portfolio.certificates.filter((c) => c.category === activeCategory);

  const lightboxItems: LightboxImage[] = filtered.map((cert) => ({
    src: cert.full,
    alt: `${cert.title} certificate from ${cert.issuer}`,
    title: cert.title,
    subtitle: `${cert.issuer} · ${cert.date}${cert.validity ? ` (${cert.validity})` : ''}`,
    width: cert.fullWidth,
    height: cert.fullHeight,
  }));

  const countFor = (cat: 'All' | CertificateCategory) =>
    cat === 'All'
      ? portfolio.certificates.length
      : portfolio.certificates.filter((c) => c.category === cat).length;

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/certifications"
          className="link-underline inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-strong)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to highlights</span>
        </Link>

        <div className="mt-6 flex flex-col gap-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
            Credentials Archive
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            All certifications ({portfolio.certificates.length})
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-[var(--text-muted)]">
            Grouped by theme with the strongest credentials first. Click any card to view the full certificate image.
          </p>
        </div>

        {/* Category Filter Chips */}
        <div
          role="group"
          aria-label="Filter certificates by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CERTIFICATE_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(cat)}
                className={`btn-press inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium cursor-pointer ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[#060E1A]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`font-mono text-[11px] ${
                    active ? 'text-[#060E1A]/80' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {countFor(cat)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Flat cards — strictly NO tilt or 3D effects */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert, idx) => (
            <article
              key={cert.id}
              className="surface-card flex h-full flex-col overflow-hidden rounded-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="group relative block aspect-[4/3] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-white cursor-pointer"
                aria-label={`Open full certificate: ${cert.title}`}
              >
                <img
                  src={cert.thumb}
                  alt={`${cert.title} certificate thumbnail`}
                  width={cert.thumbWidth}
                  height={cert.thumbHeight}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain p-2 transition-opacity duration-200 group-hover:opacity-90"
                />
                <span className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#060E1A]/75 text-white opacity-90">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 font-mono text-[var(--accent-strong)]">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      {cert.category}
                    </span>
                    <span className="font-mono text-[var(--text-muted)]">{cert.date}</span>
                  </div>
                  <h2 className="mt-2 text-sm font-semibold leading-snug text-[var(--text-primary)]">
                    {cert.title}
                  </h2>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span>{cert.issuer}</span>
                  <div className="flex items-center gap-2">
                    {cert.validity && (
                      <span className="font-mono text-[11px] text-[var(--highlight-green)]">
                        {cert.validity}
                      </span>
                    )}
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent-strong)]"
                      >
                        Verify
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Lightbox
        image={selectedIndex !== null ? lightboxItems[selectedIndex] : null}
        items={lightboxItems}
        currentIndex={selectedIndex ?? 0}
        onNavigate={(nextIndex) => setSelectedIndex(nextIndex)}
        onClose={() => setSelectedIndex(null)}
      />
    </section>
  );
}

export default CertificatesPage;
