import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolio } from '../data/portfolio';

interface FooterProps {
  isDark: boolean;
}

export function Footer({ isDark }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <p className="text-base font-semibold text-[var(--text-primary)]">
              {portfolio.meta.name}
            </p>
            <p className="text-sm text-[var(--text-muted)] max-w-md">
              {portfolio.meta.location} · B.Tech IT student &amp; Co-Founder at Nexavanta Tech Solutions.
            </p>
            <div className="pt-1">
              <a
                href={portfolio.contact.companySite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 opacity-90 hover:opacity-100 transition-opacity"
                aria-label="Visit Nexavanta Tech Solutions"
              >
                <img
                  src={isDark ? '/brand/nexavanta-logo-light.svg' : '/brand/nexavanta-logo.svg'}
                  alt="Nexavanta Tech Solutions"
                  width={150}
                  height={32}
                  loading="lazy"
                  className="h-7 w-auto"
                />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:items-end">
            <div className="flex flex-wrap items-center gap-5 text-sm text-[var(--text-secondary)]">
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
            </div>

            <div className="flex items-center gap-3">
              <a
                href={`mailto:${portfolio.contact.email}`}
                aria-label="Email Nagarajan M"
                className="btn-press inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--accent)]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={portfolio.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="btn-press inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--accent)]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={portfolio.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="btn-press inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--accent)]"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-5 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {portfolio.meta.name}. Built with React, TypeScript &amp; Tailwind CSS.</p>
          <p className="font-mono">Cybersecurity · Python · Cloud &amp; DevOps</p>
        </div>
      </div>
    </footer>
  );
}
