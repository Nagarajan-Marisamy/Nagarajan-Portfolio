import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, ExternalLink, MapPin } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { Reveal } from './Reveal';

interface ExperienceSectionProps {
  isDark: boolean;
}

export function ExperienceSection({ isDark }: ExperienceSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="pt-14 pb-12 sm:pt-20 sm:pb-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
            Experience
          </p>
          <h1
            id="experience-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Experience &amp; venture
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-muted)]">
            Building software consultancy experience alongside foundational industrial training in electronics manufacturing.
          </p>
        </Reveal>

        <div className="relative mt-10 pl-8 sm:pl-10">
          {/* Base track line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-[2px] bg-[var(--border-subtle)] sm:left-[15px]"
          />
          {/* Animated timeline line draws smoothly on mount (scaleY transform only) */}
          <motion.div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-[2px] origin-top bg-[var(--accent)] sm:left-[15px]"
            initial={prefersReduced ? { scaleY: 1 } : { scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />

          <ol className="space-y-8">
            {portfolio.experience.map((exp, idx) => (
              <li key={`${exp.organization}-${exp.role}`} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg-page)] sm:-left-[33px]"
                >
                  <Briefcase className="h-2.5 w-2.5 text-[var(--accent)]" />
                </span>

                <Reveal delay={idx * 0.06}>
                  <article className="surface-card rounded-2xl p-6 sm:p-7">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-bold text-[var(--text-primary)]">
                            {exp.role}
                          </h3>
                          {exp.badge && (
                            <span className="rounded-full bg-[var(--accent)]/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-strong)]">
                              {exp.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-medium text-[var(--text-secondary)]">
                          {exp.organization}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--text-muted)]">
                          <span className="font-mono text-[var(--accent-strong)]">{exp.period}</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" aria-hidden="true" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      {exp.logo && (
                        <div className="flex flex-col items-start gap-2 sm:items-end shrink-0">
                          <img
                            src={isDark ? exp.logo.dark : exp.logo.light}
                            alt={exp.logo.alt}
                            width={160}
                            height={36}
                            loading="lazy"
                            className="h-8 w-auto"
                          />
                          {exp.website && (
                            <a
                              href={exp.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="link-underline inline-flex items-center gap-1 whitespace-nowrap font-mono text-xs text-[var(--accent-strong)]"
                            >
                              nexavanta.me
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {exp.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
