import { GraduationCap } from '@phosphor-icons/react';
import { portfolio } from '../data/portfolio';
import { Reveal } from './Reveal';

const FACT_COLORS = [
  'text-[#0e7490] border-[#0891b2]/25',
  'text-[#6d28d9] border-[#7c3aed]/25',
  'text-[#047857] border-[#059669]/25',
  'text-[#be123c] border-[#e11d48]/25',
];

interface AboutSectionProps {
  asSection?: boolean;
}

export function AboutSection({ asSection = false }: AboutSectionProps) {
  const HeadingTag = asSection ? 'h2' : 'h1';

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className={asSection ? 'py-16 sm:py-20' : 'pt-28 pb-16 sm:pt-32 sm:pb-20'}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <HeadingTag
            id="about-heading"
            className="heading-3 section-gradient-text max-w-[680px]"
          >
            {portfolio.about.heading}
          </HeadingTag>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="min-w-0 lg:col-span-6 space-y-6" delay={0.05}>
            <div className="space-y-4">
              {portfolio.about.paragraphs.map((text, idx) => (
                <p key={idx} className="body-3 text-[var(--text-secondary)]">
                  {text}
                </p>
              ))}
            </div>

            <dl className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              {portfolio.about.quickFacts.map((fact, idx) => (
                <div
                  key={fact.label}
                  className={`surface-card rounded-2xl px-4 py-3.5 ${FACT_COLORS[idx % FACT_COLORS.length]}`}
                >
                  <dt className="caption-4 font-mono text-[var(--text-muted)]">
                    {fact.label}
                  </dt>
                  <dd className="title-4 mt-1">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className="min-w-0 lg:col-span-6" delay={0.1}>
            <div className="title-3 mb-4 flex items-center gap-2 text-[var(--text-primary)]">
              <GraduationCap className="h-5 w-5 text-[#7c3aed]" weight="regular" aria-hidden="true" />
              <span>Education timeline</span>
            </div>

            <ol className="space-y-4">
              {portfolio.education.map((edu, idx) => (
                <li key={edu.degree}>
                  <article className={`surface-card rounded-2xl p-6 ${idx === 0 ? 'hover:border-[#22d3ee]/45' : 'hover:border-[#a855f7]/45'}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`caption-4 font-mono ${idx === 0 ? 'text-[#0e7490]' : 'text-[#6d28d9]'}`}>
                        {edu.period}
                      </span>
                      {edu.highlight && (
                        <span className="caption-4 rounded-full border border-[#059669]/30 bg-[#10b981]/12 px-3 py-1 font-mono text-[#047857]">
                          {edu.highlight}
                        </span>
                      )}
                    </div>
                    <h3 className="title-2 mt-3 text-[var(--text-primary)]">
                      {edu.degree}
                    </h3>
                    <p className="body-6 mt-1 text-[var(--text-secondary)]">
                      {edu.institution}, {edu.location}
                    </p>
                    {edu.note && (
                      <p className="caption-2 mt-2 text-[var(--text-muted)]">
                        {edu.note}
                      </p>
                    )}
                  </article>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
