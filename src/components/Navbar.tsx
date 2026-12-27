import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { portfolio } from '../data/portfolio';
import { prefetchRoute } from '../routes';

interface NavLinkItem {
  label: string;
  to: string;
  sectionId?: string;
  match: string[];
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/', sectionId: 'home', match: ['/'] },
  { label: 'Projects', to: '/projects', sectionId: 'projects', match: ['/projects'] },
  { label: 'About', to: '/about', sectionId: 'about', match: ['/about'] },
  { label: 'Skills', to: '/skills', sectionId: 'skills', match: ['/skills'] },
  { label: 'Experience', to: '/experience', sectionId: 'experience', match: ['/experience', '/leadership'] },
  { label: 'Certifications', to: '/certifications', sectionId: 'certifications', match: ['/certifications', '/certificates'] },
  { label: 'Contact', to: '/contact', sectionId: 'contact', match: ['/contact'] },
  { label: 'Resume', to: '/resume', match: ['/resume'] },
];

const HOME_SECTION_IDS = [
  'home',
  'projects',
  'about',
  'skills',
  'experience',
  'leadership',
  'certifications',
  'contact',
];

const BASE_EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const headerRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  // Rainbow scroll progress indicator along top edge
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Live scroll spy when on the home page ("/")
  useEffect(() => {
    if (location.pathname !== '/') return;

    const resolveActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = 'home';

      for (const id of HOME_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) {
          current = id === 'leadership' ? 'experience' : id;
        }
      }

      // Snap to Contact when scrolled right to the bottom of the document
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        resolveActive();
      });
    };

    resolveActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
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

  const isNavItemActive = (item: NavLinkItem) => {
    if (location.pathname === '/') {
      return item.sectionId === activeSection;
    }
    if (item.to === '/projects' && location.pathname.startsWith('/projects/')) {
      return true;
    }
    return item.match.includes(location.pathname);
  };

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, item: NavLinkItem) => {
    setMenuOpen(false);
    // Smooth scroll straight to section when already on the full home page
    if (location.pathname === '/' && item.sectionId) {
      e.preventDefault();
      if (item.sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
        setActiveSection('home');
        return;
      }
      const target = document.getElementById(item.sectionId);
      if (target) {
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        setActiveSection(item.sectionId);
      }
    }
  };

  return (
    <header
      ref={headerRef}
      className="no-print fixed inset-x-0 top-0 z-50 pointer-events-none"
    >
      {/* Razor thin colorful scroll progress bar */}
      <motion.div
        aria-hidden="true"
        className="aurora-bar h-[2px] w-full origin-left"
        style={{ scaleX }}
      />

      <div className="px-4 pt-3 sm:px-6">
        {/* Floating centered iridescent glass pill */}
        <nav
          aria-label="Primary navigation"
          className="glass-nav pointer-events-auto mx-auto flex h-12 w-full lg:w-fit items-center justify-between gap-4 rounded-full px-3 sm:px-4"
        >
          <Link
            to="/"
            onClick={(e) => handleLinkClick(e, NAV_LINKS[0])}
            className="inline-flex items-center gap-2 text-[var(--text-primary)] shrink-0 pr-2"
          >
            <img
              src={portfolio.meta.photo.src}
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 rounded-full border border-[var(--border-accent)] object-cover object-top"
            />
            <span className="title-4 whitespace-nowrap">{portfolio.meta.name}</span>
          </Link>

          {/* Desktop links with gliding scroll spy active pill */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active = isNavItemActive(item);
              return (
                <li key={item.to} className="relative">
                  <Link
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    onMouseEnter={() => prefetchRoute(item.to)}
                    onFocus={() => prefetchRoute(item.to)}
                    onClick={(e) => handleLinkClick(e, item)}
                    className={`relative inline-flex items-center rounded-full px-3 py-1.5 title-4 whitespace-nowrap transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active
                        ? 'text-[#0f172a]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="active-nav-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="nav-active-pill absolute inset-0 rounded-full"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile / Tablet animated menu toggle */}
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
        </nav>
      </div>

      {/* Full height blurred mobile drawer */}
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
                const active = isNavItemActive(item);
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
                      onClick={(e) => handleLinkClick(e, item)}
                      className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 py-3 heading-5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        active
                          ? 'nav-active-pill text-[#0f172a]'
                          : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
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
