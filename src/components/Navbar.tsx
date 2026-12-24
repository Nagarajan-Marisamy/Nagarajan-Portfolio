import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Moon, Sun } from '@phosphor-icons/react';
import { portfolio } from '../data/portfolio';
import { prefetchRoute } from '../routes';

const NAV_LINKS = [
  { label: 'Home', to: '/', match: ['/'] },
  { label: 'Projects', to: '/projects', match: ['/projects'] },
  { label: 'About', to: '/about', match: ['/about'] },
  { label: 'Skills', to: '/skills', match: ['/skills'] },
  { label: 'Experience', to: '/experience', match: ['/experience', '/leadership'] },
  { label: 'Certifications', to: '/certifications', match: ['/certifications', '/certificates'] },
  { label: 'Contact', to: '/contact', match: ['/contact'] },
  { label: 'Resume', to: '/resume', match: ['/resume'] },
];

const BASE_EASE = [0.22, 1, 0.36, 1] as const;

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="no-print fixed inset-x-0 top-4 z-50 px-4 sm:px-6 pointer-events-none"
    >
      {/* Floating compact translucent pill centered off the top edge */}
      <nav
        aria-label="Primary navigation"
        className="glass-nav pointer-events-auto mx-auto flex h-12 w-full lg:w-fit items-center justify-between gap-4 rounded-full px-3 sm:px-4"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[var(--text-primary)] shrink-0 pr-2"
        >
          <img
            src={portfolio.meta.photo.src}
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 rounded-full border border-[var(--border-strong)] object-cover object-top"
          />
          <span className="title-4 whitespace-nowrap">{portfolio.meta.name}</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active = item.match.includes(location.pathname);
            return (
              <li key={item.to} className="relative">
                <Link
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  onMouseEnter={() => prefetchRoute(item.to)}
                  onFocus={() => prefetchRoute(item.to)}
                  className={`relative inline-flex items-center rounded-full px-3 py-1.5 title-4 whitespace-nowrap transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ duration: 0.45, ease: BASE_EASE }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-surface-elevated)] border border-[var(--border-strong)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2 pl-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="btn-press inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            {isDark ? (
              <Sun className="h-4 w-4" weight="regular" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" weight="regular" aria-hidden="true" />
            )}
          </button>

          {/* Animated two line menu toggle transforming between open and close */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="btn-press lg:hidden relative inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer"
          >
            <span className="relative h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-4 rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? 'translate-y-[5px] rotate-45' : 'translate-y-0 rotate-0'
                }`}
              />
              <span
                className={`absolute left-0 bottom-0 h-[1.5px] w-4 rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? '-translate-y-[5.5px] -rotate-45' : 'translate-y-0 rotate-0'
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Full height blurred mobile drawer with staggered link entrance */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: BASE_EASE }}
            className="drawer-surface pointer-events-auto lg:hidden fixed inset-0 -z-10 flex flex-col justify-center px-6 pt-24 pb-12"
          >
            <ul className="mx-auto flex w-full max-w-sm flex-col gap-2">
              {NAV_LINKS.map((item, idx) => {
                const active = item.match.includes(location.pathname);
                const delay = Math.min(idx * 0.055, 0.38);
                return (
                  <motion.li
                    key={item.to}
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
                    animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.45, delay, ease: BASE_EASE }}
                  >
                    <Link
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      onTouchStart={() => prefetchRoute(item.to)}
                      onMouseEnter={() => prefetchRoute(item.to)}
                      onClick={() => setMenuOpen(false)}
                      className={`flex min-h-[48px] items-center justify-between rounded-xl border px-4 py-3 heading-5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        active
                          ? 'border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)]'
                          : 'border-transparent text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-[var(--accent)]"
                        />
                      )}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
