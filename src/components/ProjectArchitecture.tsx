import { ArrowDown, ArrowRight } from '@phosphor-icons/react';
import type { ArchitectureStep } from '../data/portfolio';

interface ProjectArchitectureProps {
  steps: ArchitectureStep[];
  accentText?: string;
  accentBorder?: string;
  accentBg?: string;
  variant?: 'compact' | 'full';
}

/**
 * Clean responsive flow diagram depicting a project's system architecture.
 * Compact mode fits inside project cards; full mode shines on /projects/:id.
 */
export function ProjectArchitecture({
  steps,
  accentText = 'text-[#0e7490]',
  accentBorder = 'border-[#0891b2]/30',
  accentBg = 'bg-[#06b6d4]/10',
  variant = 'compact',
}: ProjectArchitectureProps) {
  if (steps.length === 0) return null;

  if (variant === 'compact') {
    return (
      <div className="space-y-2" aria-label="Architecture flow">
        <p className="caption-4 font-mono text-[var(--text-muted)]">Architecture flow</p>
        <div className="flex flex-wrap items-center gap-1.5">
          {steps.map((step, i) => (
            <div key={step.label} className="inline-flex items-center gap-1.5">
              <span
                className={`caption-5 inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-medium text-[var(--text-primary)] ${accentBorder} ${accentBg}`}
              >
                <span className={`font-mono text-[10px] ${accentText}`}>0{i + 1}</span>
                <span>{step.label}</span>
              </span>
              {i < steps.length - 1 && (
                <ArrowRight
                  className={`h-3 w-3 shrink-0 ${accentText}`}
                  weight="bold"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="surface-card rounded-3xl p-6 sm:p-8"
      aria-label="System architecture diagram"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
        <h2 className="heading-5 text-[var(--text-primary)]">System architecture</h2>
        <span className={`caption-4 font-mono ${accentText}`}>
          {steps.length} stage pipeline
        </span>
      </div>

      {/* Horizontal on desktop, vertical flow on mobile */}
      <ol className="flex flex-col lg:flex-row lg:items-stretch gap-3">
        {steps.map((step, i) => (
          <li key={step.label} className="flex flex-col lg:flex-row lg:items-center flex-1 min-w-0 gap-3">
            <div
              className={`surface-elevated flex-1 rounded-2xl border p-4 h-full flex flex-col justify-between ${accentBorder}`}
            >
              <span className={`caption-4 font-mono ${accentText}`}>0{i + 1}</span>
              <div className="mt-2">
                <p className="title-4 text-[var(--text-primary)]">{step.label}</p>
                <p className="caption-5 mt-1 text-[var(--text-muted)]">{step.detail}</p>
              </div>
            </div>
            {i < steps.length - 1 && (
              <>
                <ArrowRight
                  className={`hidden lg:block h-4 w-4 shrink-0 ${accentText}`}
                  weight="bold"
                  aria-hidden="true"
                />
                <ArrowDown
                  className={`lg:hidden h-4 w-4 self-center shrink-0 ${accentText}`}
                  weight="bold"
                  aria-hidden="true"
                />
              </>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
