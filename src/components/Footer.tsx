import { Link } from 'react-router-dom';
import { EnvelopeSimple, GithubLogo, LinkedinLogo } from '@phosphor-icons/react';
import { portfolio } from '../data/portfolio';

interface FooterProps {
  isDark: boolean;
}

export function Footer({ isDark }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print relative z-10 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="surface-card rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <p className="title-2 text-[var(--text-primary)]">
                {portfolio.meta.name}
              </p>
              <p className="caption-2 max-w-md text-[var(--text-muted)]">
                {portfolio.meta.location}. B.Tech IT student and cofounder at Nexavanta Tech Solutions.
              </p>
              <div className="pt-2">
                <a
                  href={portfolio.contact.companySite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center opacity-90 hover:opacity-100 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  aria-label="Visit Nexavanta Tech Solutions"
                >
                  <img
                    src={isDark ? '/brand/nexavanta-logo-light.svg' : '/brand/nexavanta-logo.svg'}
                    alt="Nexavanta Tech Solutions"
                    width={140}
                    height={30}
                    loading="lazy"
                    className="h-7 w-auto"
                  />
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:items-end">
              <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 caption-1 text-[var(--text-secondary)]">
                <Link to="/projects" className="link-underline hover:text-[var(--text-primary)]">
                  Projects
                </Link>
                <Link to="/certificates" className="link-underline hover:text-[var(--text-primary)]">
                  Certificates ({portfolio.certificates.length})
                </Link>
                <Link to="/resume" className="link-underline hover:text-[var(--text-primary)]">
                  Resume
                </Link>
                <Link to="/contact" className="link-underline hover:text-[var(--text-primary)]">
                  Contact
                </Link>
              </nav>

              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${portfolio.contact.email}`}
                  aria-label="Email Nagarajan M"
                  className="btn-press inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <EnvelopeSimple className="h-4 w-4" weight="regular" />
                </a>
                <a
                  href={portfolio.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="btn-press inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <LinkedinLogo className="h-4 w-4" weight="regular" />
                </a>
                <a
                  href={portfolio.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="btn-press inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <GithubLogo className="h-4 w-4" weight="regular" />
                </a>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="my-6 h-px w-full bg-[var(--border-subtle)]"
          />

          <div className="flex flex-col gap-2 caption-5 text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
            <p>© {year} {portfolio.meta.name}. Built with React, TypeScript, Tailwind CSS, and Three.js.</p>
            <p className="font-mono">Cybersecurity / Python / Cloud</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
