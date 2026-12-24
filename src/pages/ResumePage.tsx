import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, DownloadSimple, Printer } from '@phosphor-icons/react';
import { portfolio } from '../data/portfolio';

export function ResumePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const topCerts = portfolio.certificates.filter((c) => c.featured);

  return (
    <section className="pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="link-underline button-sm inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-4 w-4" weight="regular" aria-hidden="true" />
            <span>Back to portfolio</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-press button-sm inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
            >
              <Printer className="h-4 w-4 text-[var(--accent)]" weight="regular" aria-hidden="true" />
              <span>Print</span>
            </button>
            <a
              href={portfolio.meta.resumePdfUrl}
              download="Nagarajan-M-Resume.pdf"
              className="spatial-cta btn-press button-sm inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2"
            >
              <DownloadSimple className="h-4 w-4" weight="regular" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        <article className="print-sheet surface-card rounded-2xl p-6 sm:p-10 space-y-6">
          <header className="space-y-2">
            <h1 className="heading-4 text-[var(--text-primary)]">
              {portfolio.meta.name}
            </h1>
            <p className="title-4 text-[var(--accent-strong)]">
              {portfolio.meta.roleLine}
            </p>
            <p className="caption-5 flex flex-wrap gap-x-3 gap-y-1 text-[var(--text-secondary)]">
              <span>{portfolio.meta.location}</span>
              <span>/</span>
              <a href={`mailto:${portfolio.contact.email}`} className="underline">
                {portfolio.contact.email}
              </a>
              <span>/</span>
              <a href={portfolio.contact.linkedin} target="_blank" rel="noopener noreferrer" className="underline">
                {portfolio.contact.linkedinLabel}
              </a>
              <span>/</span>
              <a href={portfolio.contact.github} target="_blank" rel="noopener noreferrer" className="underline">
                {portfolio.contact.githubLabel}
              </a>
              <span>/</span>
              <a href="https://nagarajan.nexavanta.me/" target="_blank" rel="noopener noreferrer" className="underline">
                nagarajan.nexavanta.me
              </a>
            </p>
          </header>

          <div aria-hidden="true" className="h-px w-full bg-[var(--border-subtle)]" />

          <div>
            <h2 className="caption-3 font-mono text-[var(--accent-strong)]">
              Summary
            </h2>
            <p className="body-6 mt-2 text-[var(--text-secondary)]">
              {portfolio.about.paragraphs[0]}
            </p>
          </div>

          <div>
            <h2 className="caption-3 font-mono text-[var(--accent-strong)]">
              Education
            </h2>
            <div className="mt-2 space-y-3">
              {portfolio.education.map((edu) => (
                <div key={edu.degree} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <div>
                    <p className="title-4 text-[var(--text-primary)]">{edu.degree}</p>
                    <p className="caption-5 text-[var(--text-secondary)]">
                      {edu.institution}, {edu.location}
                      {edu.highlight ? `, ${edu.highlight}` : ''}
                    </p>
                  </div>
                  <span className="caption-4 font-mono text-[var(--text-muted)] shrink-0">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="caption-3 font-mono text-[var(--accent-strong)]">
              Experience
            </h2>
            <div className="mt-2 space-y-4">
              {portfolio.experience.map((exp) => (
                <div key={exp.organization}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <p className="title-4 text-[var(--text-primary)]">
                      {exp.role}, {exp.organization}
                      {exp.badge ? ` (${exp.badge})` : ''}
                    </p>
                    <span className="caption-4 font-mono text-[var(--text-muted)] shrink-0">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-2 list-disc pl-5 space-y-1 caption-5 text-[var(--text-secondary)]">
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="caption-3 font-mono text-[var(--accent-strong)]">
              Technical skills
            </h2>
            <div className="mt-2 space-y-1.5 caption-5 text-[var(--text-secondary)]">
              {portfolio.skills.map((group) => (
                <p key={group.title}>
                  <strong className="body-4 text-[var(--text-primary)]">{group.title}:</strong>{' '}
                  {group.items.join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h2 className="caption-3 font-mono text-[var(--accent-strong)]">
              Selected projects
            </h2>
            <div className="mt-2 space-y-3">
              {portfolio.projects.map((p) => (
                <div key={p.id}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <p className="title-4 text-[var(--text-primary)]">
                      {p.title}{' '}
                      <span className="caption-5 font-mono text-[var(--text-muted)]">
                        {p.stack.slice(0, 4).join(', ')}
                      </span>
                    </p>
                    <span className="caption-4 font-mono text-[var(--text-muted)] shrink-0">
                      {p.period}
                    </span>
                  </div>
                  <p className="caption-5 mt-1 text-[var(--text-secondary)]">{p.solution}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="caption-3 font-mono text-[var(--accent-strong)]">
              Leadership
            </h2>
            <ul className="mt-2 space-y-1.5 caption-5 text-[var(--text-secondary)] list-disc pl-5">
              {portfolio.leadership.map((l) => (
                <li key={l.role}>
                  <strong className="body-4 text-[var(--text-primary)]">{l.role}</strong> ({l.period}):{' '}
                  {l.highlights[0]}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="caption-3 font-mono text-[var(--accent-strong)]">
              Key certifications ({portfolio.certificates.length} total)
            </h2>
            <ul className="mt-2 grid gap-1 sm:grid-cols-2 caption-5 text-[var(--text-secondary)]">
              {topCerts.map((c) => (
                <li key={c.id}>
                  <strong className="body-4 text-[var(--text-primary)]">{c.title}</strong>, {c.issuer} ({c.date})
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}

export default ResumePage;
