import { Cpu, Database, Layers, Terminal, Wrench } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';

const ICONS = [Terminal, Database, Wrench, Cpu, Layers];

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
            Skills
          </p>
          <h1
            id="skills-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Technical toolkit
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-muted)]">
            Grouped by hands-on domain — spanning software engineering, security tooling, databases, and embedded electronics.
          </p>
        </Reveal>

        {/* Balanced 3 + 2 bento grid on desktop */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {portfolio.skills.map((group, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <Reveal key={group.title} delay={idx * 0.05} className={spanClass}>
                <TiltCard className="surface-card h-full rounded-2xl p-6 hover:border-[var(--border-accent)]">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)]/12 text-[var(--accent)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h2 className="text-base font-semibold text-[var(--text-primary)]">
                      {group.title}
                    </h2>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                    {group.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
