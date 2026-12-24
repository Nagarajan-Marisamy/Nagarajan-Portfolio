import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowSquareOut, Certificate, MagnifyingGlassPlus } from '@phosphor-icons/react';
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
    subtitle: `${cert.issuer}, ${cert.date}${cert.validity ? ` (${cert.validity})` : ''}`,
    width: cert.fullWidth,
    height: cert.fullHeight,
  }));

  const countFor = (cat: 'All' | CertificateCategory) =>
    cat === 'All'
      ? portfolio.certificates.length
      : portfolio.certificates.filter((c) => c.category === cat).length;

  return (
    <section className="pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/certifications"
          className="link-underline button-sm inline-flex items-center gap-2 whitespace-nowrap text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" weight="regular" aria-hidden="true" />
          <span>Back to highlights</span>
        </Link>

        <div className="mt-6 flex flex-col gap-3">
          <h1 className="heading-3 text-[var(--text-primary)]">
            All certifications ({portfolio.certificates.length})
          </h1>
          <p className="body-3 max-w-[680px] text-[var(--text-muted)]">
            Grouped by category with the strongest credentials first. Select any card to view the full certificate image.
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
                onClick={() => {
                  setActiveCategory(cat);
                  setSelectedIndex(null);
                }}
                className={`btn-press button-xsm inline-flex min-h-[36px] items-center gap-2 rounded-full border px-3 py-1.5 cursor-pointer ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[#000000]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`font-mono ${
                    active ? 'text-[#000000]/75' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {countFor(cat)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Flat cards, zero tilt, nested radius: 16px outer - 8px padding = 8px inner image */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert, idx) => (
            <article
              key={cert.id}
              className="surface-card flex h-full flex-col justify-between rounded-2xl p-2 hover:border-[var(--border-strong)]"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[#ffffff] cursor-pointer"
                aria-label={`Open full certificate: ${cert.title}`}
              >
                <img
                  src={cert.thumb}
                  alt={`${cert.title} certificate thumbnail`}
                  width={cert.thumbWidth}
                  height={cert.thumbHeight}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain p-2 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-90"
                />
                <span className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#d4d4d4] bg-[#ffffff]/90 text-[#0a0a0a]">
                  <MagnifyingGlassPlus className="h-4 w-4" weight="regular" aria-hidden="true" />
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2 caption-4">
                    <span className="inline-flex items-center gap-1 font-mono text-[var(--accent-strong)]">
                      <Certificate className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                      {cert.category}
                    </span>
                    <span className="font-mono text-[var(--text-muted)]">{cert.date}</span>
                  </div>
                  <h2 className="title-4 mt-2 text-[var(--text-primary)]">
                    {cert.title}
                  </h2>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 caption-5 text-[var(--text-muted)]">
                  <span>{cert.issuer}</span>
                  <div className="flex items-center gap-2">
                    {cert.validity && (
                      <span className="font-mono text-[var(--highlight-green)]">
                        {cert.validity}
                      </span>
                    )}
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline inline-flex items-center gap-1 font-mono text-[var(--accent-strong)]"
                      >
                        Verify
                        <ArrowSquareOut className="h-3 w-3" weight="regular" aria-hidden="true" />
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
