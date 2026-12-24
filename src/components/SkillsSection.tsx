import { Cpu, Database, Stack, TerminalWindow, Wrench } from '@phosphor-icons/react';
import { portfolio } from '../data/portfolio';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';

const ICONS = [TerminalWindow, Database, Wrench, Cpu, Stack];
const SKILL_ACCENTS = [
  { iconBg: 'bg-[#06b6d4]/12 border-[#0891b2]/35 text-[#0e7490]', chip: 'border-[#0891b2]/25', hover: 'hover:border-[#0891b2]/45' },
  { iconBg: 'bg-[#10b981]/12 border-[#059669]/35 text-[#047857]', chip: 'border-[#059669]/25', hover: 'hover:border-[#059669]/45' },
  { iconBg: 'bg-[#7c3aed]/12 border-[#7c3aed]/35 text-[#6d28d9]', chip: 'border-[#7c3aed]/25', hover: 'hover:border-[#7c3aed]/45' },
  { iconBg: 'bg-[#f59e0b]/12 border-[#d97706]/35 text-[#b45309]', chip: 'border-[#d97706]/25', hover: 'hover:border-[#d97706]/45' },
  { iconBg: 'bg-[#f43f5e]/12 border-[#e11d48]/35 text-[#be123c]', chip: 'border-[#e11d48]/25', hover: 'hover:border-[#e11d48]/45' },
];

interface SkillsSectionProps {
  asSection?: boolean;
}

export function SkillsSection({ asSection = false }: SkillsSectionProps) {
  const HeadingTag = asSection ? 'h2' : 'h1';

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className={asSection ? 'py-16 sm:py-20' : 'pt-28 pb-16 sm:pt-32 sm:pb-20'}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <HeadingTag
            id="skills-heading"
            className="heading-3 section-gradient-text"
          >
            Technical toolkit
          </HeadingTag>
          <p className="body-3 mt-3 max-w-[680px] text-[var(--text-muted)]">
            Grouped by practical domain across software engineering, security tooling, databases, and embedded electronics.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {portfolio.skills.map((group, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const accent = SKILL_ACCENTS[idx % SKILL_ACCENTS.length];
            const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <Reveal key={group.title} delay={idx * 0.05} className={spanClass}>
                <TiltCard
                  maxTilt={3.5}
                  className={`surface-card h-full rounded-2xl p-6 ${accent.hover}`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${accent.iconBg}`}>
                      <Icon className="h-5 w-5" weight="regular" aria-hidden="true" />
                    </span>
                    <h3 className="title-2 text-[var(--text-primary)]">
                      {group.title}
                    </h3>
                  </div>
                  <p className="caption-2 mt-3 text-[var(--text-muted)]">
                    {group.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className={`caption-4 rounded-full border bg-[var(--bg-surface-elevated)] px-3 py-1 font-mono text-[var(--text-primary)] ${accent.chip}`}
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
