import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { useDeviceCapability } from '../hooks/useDeviceCapability';
import { HeroPoster } from './HeroPoster';
import { HeroSceneBoundary } from './HeroSceneBoundary';
import { MagneticButton } from './MagneticButton';
import { TypingLine } from './TypingLine';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

interface HeroSectionProps {
  isDark: boolean;
}

export function HeroSection({ isDark }: HeroSectionProps) {
  const { canUse3D } = useDeviceCapability();
  const stageRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [mount3D, setMount3D] = useState(false);

  // Pause WebGL rendering when hero leaves viewport
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Defer lazy 3D chunk until first pointer/scroll interaction (or 3s idle)
  // so initial paint, hydration, and interactivity are never blocked by WebGL init.
  useEffect(() => {
    if (!canUse3D) {
      setMount3D(false);
      return;
    }
    let mounted = false;
    const activate = () => {
      if (mounted) return;
      mounted = true;
      setMount3D(true);
      cleanup();
    };
    const timer = window.setTimeout(activate, 3000);
    const cleanup = () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointermove', activate);
      window.removeEventListener('scroll', activate);
      window.removeEventListener('keydown', activate);
    };
    window.addEventListener('pointermove', activate, { passive: true, once: true });
    window.addEventListener('scroll', activate, { passive: true, once: true });
    window.addEventListener('keydown', activate, { passive: true, once: true });
    return cleanup;
  }, [canUse3D]);

  return (
    <section
      aria-label="Introduction"
      className="relative flex min-h-[calc(100vh-14rem)] items-center overflow-hidden py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle static ambient radial glow (no animated blur/filter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full opacity-30"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(20,184,166,0.22) 0%, rgba(10,22,40,0) 70%)'
            : 'radial-gradient(circle, rgba(13,148,136,0.14) 0%, rgba(246,248,251,0) 70%)',
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Core recruiter scan in < 5 seconds */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--highlight-green)]"
              />
              <span>{portfolio.meta.availabilityLabel}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
                {portfolio.meta.name}
              </h1>
              <div className="flex flex-wrap items-center gap-2 min-h-[28px]">
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
                  Focus:
                </span>
                <TypingLine
                  items={portfolio.meta.typingItems}
                  staticFallback={portfolio.meta.roleLine}
                />
              </div>
              <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {portfolio.meta.pitch}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton>
                <a
                  href={portfolio.meta.resumePdfUrl}
                  download="Nagarajan-M-Resume.pdf"
                  className="btn-press inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#060E1A] hover:bg-[var(--accent-strong)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </MagneticButton>

              <MagneticButton>
                <Link
                  to="/projects"
                  className="btn-press inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-accent)]"
                >
                  <span>View Projects</span>
                  <ArrowRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                </Link>
              </MagneticButton>
            </div>

            {/* Quiet recruiter proof strip */}
            <dl
              aria-label="Key highlights"
              className="grid max-w-xl grid-cols-1 gap-3 pt-2 sm:grid-cols-3"
            >
              {portfolio.heroProof.map((item) => (
                <div
                  key={item.value}
                  className="surface-card rounded-xl px-3.5 py-2.5"
                >
                  <dt className="font-mono text-sm font-semibold text-[var(--accent-strong)]">
                    {item.value}
                  </dt>
                  <dd className="text-[11px] text-[var(--text-muted)]">{item.label}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                {portfolio.meta.location}
              </span>
              <a
                href={`mailto:${portfolio.contact.email}`}
                className="link-underline inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]"
              >
                <Mail className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                Email
              </a>
              <a
                href={portfolio.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]"
              >
                <Linkedin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={portfolio.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]"
              >
                <Github className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                GitHub
              </a>
            </div>
          </div>

          {/* Right: Portrait + Lightweight 3D Shield Backdrop */}
          <div ref={stageRef} className="lg:col-span-5">
            <div className="relative mx-auto flex aspect-[4/4.3] w-full max-w-[440px] items-center justify-center rounded-3xl glass-panel p-5">
              {/* Background layer: Static SVG poster or lazy R3F 3D scene */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
                {canUse3D && mount3D ? (
                  <HeroSceneBoundary fallback={<HeroPoster isDark={isDark} />}>
                    <Suspense fallback={<HeroPoster isDark={isDark} />}>
                      <HeroScene3D isDark={isDark} active={inView} />
                    </Suspense>
                  </HeroSceneBoundary>
                ) : (
                  <HeroPoster isDark={isDark} />
                )}
              </div>

              {/* Foreground crisp portrait (LCP image, eager) */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="h-56 w-56 overflow-hidden rounded-2xl border-2 border-[var(--border-accent)] bg-[var(--bg-surface-elevated)] shadow-xl sm:h-64 sm:w-64 lg:h-72 lg:w-72">
                  <img
                    src={portfolio.meta.photo.src}
                    alt={portfolio.meta.photo.alt}
                    width={portfolio.meta.photo.width}
                    height={portfolio.meta.photo.height}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-4 py-2 text-center shadow-sm">
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    B.Tech IT · KPRIET
                  </p>
                  <p className="font-mono text-[11px] text-[var(--accent-strong)]">
                    Co-Founder · Nexavanta
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
