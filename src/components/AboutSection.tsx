import { GraduationCap } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
            About
          </p>
          <h1
            id="about-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            {portfolio.about.heading}
          </h1>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Story & Quick Facts */}
          <Reveal className="lg:col-span-6 space-y-5" delay={0.05}>
            {portfolio.about.paragraphs.map((text, idx) => (
              <p key={idx} className="text-base leading-relaxed text-[var(--text-secondary)]">
                {text}
              </p>
            ))}

            <dl className="mt-6 grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              {portfolio.about.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="surface-card rounded-xl px-4 py-3.5"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Education Timeline */}
          <Reveal className="lg:col-span-6" delay={0.12}>
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] mb-6">
              <GraduationCap className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Education Timeline</span>
            </div>

            <ol className="relative space-y-6 border-l border-[var(--border-subtle)] pl-6">
              {portfolio.education.map((edu) => (
                <li key={edu.degree} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[var(--bg-page)]"
                  />
                  <div className="surface-card rounded-xl p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[var(--accent-strong)]">
                        {edu.period}
                      </span>
                      {edu.highlight && (
                        <span className="rounded-full bg-[var(--highlight-green)]/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--highlight-green)]">
                          {edu.highlight}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                      {edu.degree}
                    </h3>
                    <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                      {edu.institution}, {edu.location}
                    </p>
                    {edu.note && (
                      <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                        {edu.note}
                      </p>
                    )}
                  </div>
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
