import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  DownloadSimple,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  MapPin,
  ShieldCheck,
} from '@phosphor-icons/react';
import { portfolio } from '../data/portfolio';
import { useDeviceCapability } from '../hooks/useDeviceCapability';
import { HeroPoster } from './HeroPoster';
import { HeroSceneBoundary } from './HeroSceneBoundary';
import { MagneticButton } from './MagneticButton';
import { TiltCard } from './TiltCard';
import { TypingLine } from './TypingLine';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

interface HeroSectionProps {
  isDark: boolean;
}

export function HeroSection({ isDark }: HeroSectionProps) {
  const { canUse3D } = useDeviceCapability();
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [mount3D, setMount3D] = useState(false);

  // Smooth scroll linked spatial depth parallax (GPU transform only)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, -38]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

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
    const timer = window.setTimeout(activate, 250);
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
      ref={sectionRef}
      aria-label="Introduction"
      className="relative flex min-h-[calc(100vh-4rem)] items-center pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Clean Apple style hierarchy */}
          <div className="min-w-0 lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <div className="surface-card inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 caption-4 text-[var(--text-secondary)]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--highlight-green)] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--highlight-green)]" />
                </span>
                <span>{portfolio.meta.availabilityLabel}</span>
              </div>

              <h1 className="heading-1 hero-gradient-text max-w-[680px]">
                Securing software
                <br />
                from silicon to cloud
              </h1>

              <p className="body-3 max-w-[600px] text-[var(--text-secondary)]">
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
                  className="spatial-cta btn-press button-md inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5"
                >
                  <span>Explore projects</span>
                  <ArrowRight className="h-4 w-4" weight="regular" aria-hidden="true" />
                </Link>
              </MagneticButton>

              <a
                href={portfolio.meta.resumePdfUrl}
                download="Nagarajan-M-Resume.pdf"
                className="surface-card btn-press button-sm inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 py-2.5 text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                <DownloadSimple className="h-4 w-4 text-[var(--accent)]" weight="regular" aria-hidden="true" />
                <span>Download resume</span>
              </a>
            </div>

            {/* Layered frosted glass proof strip */}
            <dl
              aria-label="Key highlights"
              className="grid max-w-xl grid-cols-1 gap-3 pt-4 sm:grid-cols-3"
            >
              {portfolio.heroProof.map((item) => (
                <div
                  key={item.value}
                  className="surface-card rounded-2xl px-4 py-3.5"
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

          {/* Right: True layered 3D Spatial Glass stage with scroll parallax */}
          <motion.div
            ref={stageRef}
            className="min-w-0 lg:col-span-5"
            style={prefersReduced ? undefined : { y: stageY, scale: stageScale }}
          >
            <TiltCard
              maxTilt={7}
              className="surface-card depth-stage relative mx-auto flex aspect-[4/4.35] w-full max-w-[460px] items-center justify-center rounded-3xl p-4"
            >
              <div className="pointer-events-none absolute inset-2 overflow-hidden rounded-2xl">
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

              {/* Floating frosted credential chip popped forward in 3D space */}
              <div className="surface-elevated depth-layer-3 absolute right-4 top-4 z-20 hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 backdrop-blur-md">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" weight="regular" aria-hidden="true" />
                <span className="caption-4 font-mono text-[var(--text-primary)]">ISO/IEC 27701</span>
              </div>

              <div className="relative z-10 flex flex-col items-center depth-stage">
                <div className="depth-layer-2 h-48 w-48 overflow-hidden rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-surface-elevated)] shadow-2xl sm:h-56 sm:w-56 lg:h-60 lg:w-60">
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
                <div className="surface-elevated depth-layer-3 mt-4 rounded-2xl px-5 py-2.5 text-center backdrop-blur-md">
                  <p className="title-5 text-[var(--text-primary)]">
                    B.Tech IT, KPRIET
                  </p>
                  <p className="caption-4 mt-0.5 font-mono text-[var(--accent-strong)]">
                    Cofounder, Nexavanta
                  </p>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
