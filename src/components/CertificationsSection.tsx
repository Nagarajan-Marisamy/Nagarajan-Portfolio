import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowSquareOut, Certificate, MagnifyingGlassPlus } from '@phosphor-icons/react';
import { portfolio } from '../data/portfolio';
import { Lightbox, type LightboxImage } from './Lightbox';
import { Reveal } from './Reveal';

interface CertificationsSectionProps {
  asSection?: boolean;
}

export function CertificationsSection({ asSection = false }: CertificationsSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const topSix = portfolio.certificates.filter((c) => c.featured).slice(0, 6);
  const HeadingTag = asSection ? 'h2' : 'h1';

  const lightboxItems: LightboxImage[] = topSix.map((cert) => ({
    src: cert.full,
    alt: `${cert.title} certificate from ${cert.issuer}`,
    title: cert.title,
    subtitle: `${cert.issuer}, ${cert.date}${cert.validity ? ` (${cert.validity})` : ''}`,
    width: cert.fullWidth,
    height: cert.fullHeight,
  }));

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className={asSection ? 'py-16 sm:py-20' : 'pt-28 pb-16 sm:pt-32 sm:pb-20'}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <HeadingTag
                id="certifications-heading"
                className="heading-3 text-[var(--text-primary)]"
              >
                Verified credentials
              </HeadingTag>
              <p className="body-3 mt-3 max-w-[680px] text-[var(--text-muted)]">
                Highlighting my top six credentials. Select any certificate to inspect the full copy.
              </p>
            </div>

            <Link
              to="/certificates"
              className="btn-press button-sm inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-[var(--text-primary)] hover:border-[var(--border-accent)] sm:self-auto"
            >
              <span>View all {portfolio.certificates.length} certificates</span>
              <ArrowRight className="h-4 w-4 text-[var(--accent)]" weight="regular" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* Flat cards, zero tilt, nested radius: 16px outer card - 8px padding = 8px inner image */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topSix.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.04}>
              <article className="surface-card flex h-full flex-col justify-between rounded-2xl p-2 hover:border-[var(--border-strong)]">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[#ffffff] cursor-pointer"
                  aria-label={`View full certificate: ${cert.title}`}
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
                    <h3 className="title-4 mt-2 text-[var(--text-primary)]">
                      {cert.title}
                    </h3>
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
            </Reveal>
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

export default CertificationsSection;
