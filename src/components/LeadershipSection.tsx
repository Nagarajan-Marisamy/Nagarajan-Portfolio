import { Users, Wallet } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { Reveal } from './Reveal';

const ICONS = [Users, Wallet];

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="pt-8 pb-16 sm:pt-10 sm:pb-20 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
            Leadership
          </p>
          <h2
            id="leadership-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
          >
            Leadership &amp; mentoring
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-muted)]">
            Student leadership roles that built communication, coordination, and peer-mentoring habits.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {portfolio.leadership.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <Reveal key={item.role} delay={idx * 0.06}>
                <article className="surface-card h-full rounded-2xl p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/12 text-[var(--accent)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-[var(--text-primary)]">
                          {item.role}
                        </h3>
                        <p className="text-xs text-[var(--text-muted)]">{item.organization}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[var(--accent-strong)] shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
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
