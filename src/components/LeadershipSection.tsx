import { Users, Wallet } from '@phosphor-icons/react';
import { portfolio } from '../data/portfolio';
import { Reveal } from './Reveal';

const ICONS = [Users, Wallet];
const LEAD_ACCENTS = [
  { icon: 'bg-[#f43f5e]/12 border-[#e11d48]/35 text-[#be123c]', dot: 'bg-[#e11d48]', period: 'text-[#be123c]', hover: 'hover:border-[#e11d48]/45' },
  { icon: 'bg-[#f59e0b]/12 border-[#d97706]/35 text-[#b45309]', dot: 'bg-[#d97706]', period: 'text-[#b45309]', hover: 'hover:border-[#d97706]/45' },
];

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2
            id="leadership-heading"
            className="heading-4 section-gradient-text"
          >
            Leadership and mentoring
          </h2>
          <p className="body-3 mt-2 max-w-[680px] text-[var(--text-muted)]">
            Student leadership roles that built communication, coordination, and peer mentoring habits.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {portfolio.leadership.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const accent = LEAD_ACCENTS[idx % LEAD_ACCENTS.length];
            return (
              <Reveal key={item.role} delay={idx * 0.06}>
                <article className={`surface-card h-full rounded-2xl p-6 sm:p-8 ${accent.hover}`}>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${accent.icon}`}>
                        <Icon className="h-5 w-5" weight="regular" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="title-2 text-[var(--text-primary)]">
                          {item.role}
                        </h3>
                        <p className="caption-5 text-[var(--text-muted)]">{item.organization}</p>
                      </div>
                    </div>
                    <span className={`caption-4 font-mono shrink-0 ${accent.period}`}>
                      {item.period}
                    </span>
                  </div>

                  <p className="body-6 mt-4 text-[var(--text-secondary)]">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="body-6 flex items-start gap-2.5 text-[var(--text-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
