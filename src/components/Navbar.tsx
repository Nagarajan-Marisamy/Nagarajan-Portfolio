import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { portfolio } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'Home', to: '/', match: ['/'] },
  { label: 'About', to: '/about', match: ['/about'] },
  { label: 'Skills', to: '/skills', match: ['/skills'] },
  { label: 'Projects', to: '/projects', match: ['/projects'] },
  { label: 'Experience', to: '/experience', match: ['/experience', '/leadership'] },
  { label: 'Certifications', to: '/certifications', match: ['/certifications', '/certificates'] },
  { label: 'Contact', to: '/contact', match: ['/contact'] },
  { label: 'Resume', to: '/resume', match: ['/resume'] },
];

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="no-print sticky top-0 z-40 w-full glass-panel border-x-0 border-t-0 shadow-sm">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 font-semibold tracking-tight text-[var(--text-primary)] shrink-0"
        >
          <img
            src={portfolio.meta.photo.src}
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-full border border-[var(--border-accent)] object-cover object-top"
          />
          <span className="text-sm sm:text-base">{portfolio.meta.name}</span>
        </Link>

        {/* Desktop Links — deterministic animated underline across EVERY route */}
        <ul className="hidden md:flex items-center md:gap-3 lg:gap-5">
          {NAV_LINKS.map((item) => {
            const active = item.match.includes(location.pathname);
            return (
              <li key={item.to} className="relative">
                <Link
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`relative inline-block whitespace-nowrap px-1 py-2 text-xs lg:text-sm transition-colors ${
                    active
                      ? 'text-[var(--text-primary)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="active-nav-line"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-[var(--accent)]"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="btn-press inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--accent)] cursor-pointer"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="btn-press md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] cursor-pointer"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav"
          className="md:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 pb-5 pt-3 shadow-lg"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = item.match.includes(location.pathname);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[var(--accent)]/12 text-[var(--accent-strong)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
