import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, ExternalLink, Maximize2 } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { Lightbox, type LightboxImage } from './Lightbox';
import { Reveal } from './Reveal';

export function CertificationsSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const topSix = portfolio.certificates.filter((c) => c.featured).slice(0, 6);

  const lightboxItems: LightboxImage[] = topSix.map((cert) => ({
    src: cert.full,
    alt: `${cert.title} certificate from ${cert.issuer}`,
    title: cert.title,
    subtitle: `${cert.issuer} · ${cert.date}${cert.validity ? ` (${cert.validity})` : ''}`,
    width: cert.fullWidth,
    height: cert.fullHeight,
  }));

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                Certifications
              </p>
              <h1
                id="certifications-heading"
                className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                Credentials &amp; certifications
              </h1>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-muted)]">
                Showing my top 6 credentials here. Click any certificate to inspect the full copy.
              </p>
            </div>

            <Link
              to="/certificates"
              className="btn-press inline-flex items-center gap-2 self-start rounded-xl border border-[var(--border-accent)] bg-[var(--accent)]/10 px-4 py-2.5 text-sm font-medium text-[var(--accent-strong)] hover:bg-[var(--accent)]/18 sm:self-auto"
            >
              <span>View all {portfolio.certificates.length} certificates</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* Flat certificate cards — NO tilt or 3D effects */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {topSix.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.04}>
              <article className="surface-card flex h-full flex-col overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="group relative block aspect-[4/3] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-white cursor-pointer"
                  aria-label={`View full certificate: ${cert.title}`}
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
                    <h3 className="mt-2 text-sm font-semibold leading-snug text-[var(--text-primary)]">
                      {cert.title}
                    </h3>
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
