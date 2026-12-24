import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  DownloadSimple,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  MapPin,
} from '@phosphor-icons/react';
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

  // Defer lazy WebGL chunk until interaction or brief idle so initial paint stays instant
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
    const timer = window.setTimeout(activate, 1800);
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
      className="relative flex min-h-[calc(100vh-4rem)] items-center pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Single clear value proposition & primary action */}
          <div className="min-w-0 lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <h1 className="heading-1 hero-gradient-text max-w-[680px]">
                Securing software
                <br />
                from silicon to cloud
              </h1>

              <p className="body-3 max-w-[680px] text-[var(--text-secondary)]">
                I am {portfolio.meta.name}, a B.Tech IT student and Nexavanta cofounder
                moving from electronics into cybersecurity, Python systems, and cloud engineering.
              </p>

              <div className="flex flex-wrap items-center gap-2 min-h-[24px]">
                <span className="caption-4 font-mono text-[var(--text-muted)]">
                  Focus
                </span>
                <TypingLine
                  items={portfolio.meta.typingItems}
                  staticFallback={portfolio.meta.roleLine}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <MagneticButton>
                <Link
                  to="/projects"
                  className="btn-press button-md inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-[#000000] hover:bg-[var(--accent-strong)]"
                >
                  <span>Explore projects</span>
                  <ArrowRight className="h-4 w-4" weight="regular" aria-hidden="true" />
                </Link>
              </MagneticButton>

              <a
                href={portfolio.meta.resumePdfUrl}
                download="Nagarajan-M-Resume.pdf"
                className="btn-press button-sm link-underline inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3 py-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <DownloadSimple className="h-4 w-4" weight="regular" aria-hidden="true" />
                <span>Download resume</span>
              </a>
            </div>

            {/* Proof strip directly under primary CTA */}
            <dl
              aria-label="Key highlights"
              className="grid max-w-xl grid-cols-1 gap-3 pt-4 sm:grid-cols-3"
            >
              {portfolio.heroProof.map((item) => (
                <div
                  key={item.value}
                  className="surface-card rounded-xl px-4 py-3"
                >
                  <dt className="title-4 font-mono text-[var(--text-primary)]">
                    {item.value}
                  </dt>
                  <dd className="caption-5 mt-1 text-[var(--text-muted)]">
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 caption-2 text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[var(--accent)]" weight="regular" aria-hidden="true" />
                {portfolio.meta.location}
              </span>
              <a
                href={`mailto:${portfolio.contact.email}`}
                className="link-underline inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]"
              >
                <EnvelopeSimple className="h-4 w-4 text-[var(--accent)]" weight="regular" aria-hidden="true" />
                Email
              </a>
              <a
                href={portfolio.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]"
              >
                <LinkedinLogo className="h-4 w-4 text-[var(--accent)]" weight="regular" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={portfolio.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]"
              >
                <GithubLogo className="h-4 w-4 text-[var(--accent)]" weight="regular" aria-hidden="true" />
                GitHub
              </a>
            </div>
          </div>

          {/* Right: 3D architectural centerpiece framing LCP portrait (nested radii: 24px - 16px = 8px) */}
          <div ref={stageRef} className="min-w-0 lg:col-span-5">
            <div className="surface-card relative mx-auto flex aspect-[4/4.2] w-full max-w-[440px] items-center justify-center rounded-3xl p-4">
              <div className="pointer-events-none absolute inset-4 overflow-hidden rounded-lg">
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

              <div className="relative z-10 flex flex-col items-center">
                <div className="h-52 w-52 overflow-hidden rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-surface-elevated)] sm:h-60 sm:w-60 lg:h-64 lg:w-64">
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
                <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-center">
                  <p className="title-5 text-[var(--text-primary)]">
                    B.Tech IT, KPRIET
                  </p>
                  <p className="caption-4 mt-0.5 font-mono text-[var(--accent-strong)]">
                    Cofounder, Nexavanta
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
