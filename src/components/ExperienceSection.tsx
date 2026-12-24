import { ArrowSquareOut, Briefcase, MapPin } from '@phosphor-icons/react';
import { portfolio } from '../data/portfolio';
import { Reveal } from './Reveal';

const EXP_ACCENTS = [
  { icon: 'bg-[#7c3aed]/12 border-[#7c3aed]/35 text-[#6d28d9]', dot: 'bg-[#7c3aed]', badge: 'border-[#7c3aed]/35 text-[#6d28d9]', hover: 'hover:border-[#7c3aed]/45' },
  { icon: 'bg-[#2563eb]/12 border-[#2563eb]/35 text-[#1d4ed8]', dot: 'bg-[#2563eb]', badge: 'border-[#2563eb]/35 text-[#1d4ed8]', hover: 'hover:border-[#2563eb]/45' },
];

interface ExperienceSectionProps {
  asSection?: boolean;
}

export function ExperienceSection({ asSection = false }: ExperienceSectionProps) {
  const HeadingTag = asSection ? 'h2' : 'h1';

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className={asSection ? 'py-16 sm:py-20' : 'pt-28 pb-12 sm:pt-32 sm:pb-16'}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <HeadingTag
            id="experience-heading"
            className="heading-3 section-gradient-text"
          >
            Experience and venture
          </HeadingTag>
          <p className="body-3 mt-3 max-w-[680px] text-[var(--text-muted)]">
            Building software consultancy experience alongside foundational industrial training in electronics manufacturing.
          </p>
        </Reveal>

        <ol className="mt-10 grid gap-6 lg:grid-cols-2">
          {portfolio.experience.map((exp, idx) => {
            const accent = EXP_ACCENTS[idx % EXP_ACCENTS.length];
            return (
              <li key={`${exp.organization}-${exp.role}`}>
                <Reveal delay={idx * 0.06} className="h-full">
                  <article className={`surface-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8 ${accent.hover}`}>
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${accent.icon}`}>
                            <Briefcase className="h-5 w-5" weight="regular" aria-hidden="true" />
                          </span>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="heading-5 text-[var(--text-primary)]">
                                {exp.role}
                              </h3>
                              {exp.badge && (
                                <span className={`caption-4 rounded-full border bg-[var(--bg-surface-elevated)] px-2.5 py-0.5 font-mono ${accent.badge}`}>
                                  {exp.badge}
                                </span>
                              )}
                            </div>
                            <p className="title-4 mt-1 text-[var(--text-secondary)]">
                              {exp.organization}
                            </p>
                          </div>
                        </div>

                        {exp.logo && (
                          <img
                            src={exp.logo.light}
                            alt={exp.logo.alt}
                            width={140}
                            height={32}
                            loading="lazy"
                            className="h-7 w-auto shrink-0"
                          />
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-4 caption-4 text-[var(--text-muted)]">
                        <span className="font-mono text-[#0e7490]">{exp.period}</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#e11d48]" weight="regular" aria-hidden="true" />
                          {exp.location}
                        </span>
                      </div>

                      <ul className="mt-6 space-y-2.5">
                        {exp.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="body-6 flex items-start gap-2.5 text-[var(--text-secondary)]"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {exp.website && (
                      <div className="mt-6 pt-2">
                        <a
                          href={exp.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline button-xsm inline-flex items-center gap-1.5 font-mono text-[#0e7490]"
                        >
                          nexavanta.me
                          <ArrowSquareOut className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
