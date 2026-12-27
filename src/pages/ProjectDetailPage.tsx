import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowSquareOut,
  Check,
  CheckCircle,
  Copy,
  GithubLogo,
  Lightbulb,
  MagnifyingGlassPlus,
  Wrench,
} from '@phosphor-icons/react';
import { portfolio } from '../data/portfolio';
import { Lightbox, type LightboxImage } from '../components/Lightbox';
import { ProjectArchitecture } from '../components/ProjectArchitecture';
import { Reveal } from '../components/Reveal';

const CASE_ACCENTS = [
  { text: 'text-[#0e7490]', dot: 'bg-[#0891b2]', border: 'border-[#0891b2]/30', bg: 'bg-[#06b6d4]/10' },
  { text: 'text-[#6d28d9]', dot: 'bg-[#7c3aed]', border: 'border-[#7c3aed]/30', bg: 'bg-[#7c3aed]/10' },
  { text: 'text-[#be123c]', dot: 'bg-[#e11d48]', border: 'border-[#e11d48]/30', bg: 'bg-[#f43f5e]/10' },
  { text: 'text-[#b45309]', dot: 'bg-[#d97706]', border: 'border-[#d97706]/30', bg: 'bg-[#f59e0b]/10' },
];

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const projectIndex = portfolio.projects.findIndex((p) => p.id === id);
  const project = projectIndex >= 0 ? portfolio.projects[projectIndex] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedIndex(null);
    setCopiedCmd(false);
  }, [id]);

  if (!project) {
    return (
      <section className="flex min-h-[75vh] items-center justify-center px-4 pt-28 pb-20">
        <div className="surface-card max-w-md w-full rounded-3xl p-8 text-center">
          <h1 className="heading-5 text-[var(--text-primary)]">Project not found</h1>
          <p className="body-6 mt-2 text-[var(--text-muted)]">
            This case study does not exist. Explore all selected projects instead.
          </p>
          <Link
            to="/projects"
            className="spatial-cta btn-press button-sm mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2"
          >
            <ArrowLeft className="h-4 w-4" weight="regular" aria-hidden="true" />
            <span>Back to projects</span>
          </Link>
        </div>
      </section>
    );
  }

  const accent = CASE_ACCENTS[projectIndex % CASE_ACCENTS.length];
  const prevProject =
    portfolio.projects[(projectIndex - 1 + portfolio.projects.length) % portfolio.projects.length];
  const nextProject =
    portfolio.projects[(projectIndex + 1) % portfolio.projects.length];

  const galleryItems: LightboxImage[] = project.screenshots.map((shot) => ({
    src: shot.src,
    alt: shot.alt,
    title: project.title,
    subtitle: shot.caption,
    width: shot.width,
    height: shot.height,
  }));

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(project.codeSnippet);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <article className="pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Back link */}
        <Link
          to="/projects"
          className="link-underline button-sm inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" weight="regular" aria-hidden="true" />
          <span>All projects</span>
        </Link>

        {/* Header */}
        <Reveal>
          <header className="surface-card rounded-3xl p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className={`caption-4 rounded-full border px-3 py-1 font-mono ${accent.border} ${accent.bg} ${accent.text}`}>
                Case study 0{projectIndex + 1} · {project.period}
              </span>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="spatial-cta btn-press button-sm inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2"
                >
                  <GithubLogo className="h-4 w-4" weight="regular" aria-hidden="true" />
                  <span>{project.githubLabel ?? 'View on GitHub'}</span>
                  <ArrowSquareOut className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="space-y-2">
              <h1 className="heading-2 section-gradient-text max-w-[680px]">
                {project.title}
              </h1>
              <p className="title-2 text-[var(--text-secondary)]">{project.subtitle}</p>
            </div>

            <p className="body-3 max-w-[740px] text-[var(--text-secondary)]">
              {project.overview}
            </p>

            {/* Real technical specs / metrics strip */}
            <dl className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className={`surface-elevated rounded-2xl border p-4 ${accent.border}`}
                >
                  <dt className={`title-2 font-mono ${accent.text}`}>{metric.value}</dt>
                  <dd className="caption-5 mt-1 text-[var(--text-muted)]">{metric.label}</dd>
                </div>
              ))}
            </dl>

            <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className={`caption-4 rounded-full border bg-[var(--bg-surface-elevated)] px-3 py-1 font-mono ${accent.border} ${accent.text}`}
                >
                  {tech}
                </li>
              ))}
            </ul>
          </header>
        </Reveal>

        {/* Full visual architecture flow diagram */}
        <Reveal delay={0.04}>
          <ProjectArchitecture
            steps={project.architecture}
            accentText={accent.text}
            accentBorder={accent.border}
            accentBg={accent.bg}
            variant="full"
          />
        </Reveal>

        {/* Problem vs Solution */}
        <Reveal delay={0.06}>
          <div className="grid gap-5 md:grid-cols-2">
            <section className="surface-card rounded-3xl p-6 sm:p-8">
              <h2 className="title-2 text-[var(--text-primary)]">The problem</h2>
              <p className="body-3 mt-3 text-[var(--text-secondary)]">{project.problem}</p>
            </section>
            <section className="surface-card rounded-3xl p-6 sm:p-8">
              <h2 className="title-2 text-[var(--text-primary)]">The solution</h2>
              <p className="body-3 mt-3 text-[var(--text-secondary)]">{project.solution}</p>
            </section>
          </div>
        </Reveal>

        {/* Screenshot Gallery */}
        {project.screenshots.length > 0 && (
          <Reveal delay={0.08}>
            <section className="space-y-4">
              <h2 className="heading-5 text-[var(--text-primary)]">Screenshots and output</h2>
              <div className="grid gap-5 md:grid-cols-2">
                {project.screenshots.map((shot, idx) => (
                  <figure key={shot.src} className="surface-card rounded-2xl p-2">
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] cursor-pointer"
                      aria-label={`Zoom screenshot: ${shot.caption}`}
                    >
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain p-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                      />
                      <span className="caption-4 absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#0f172a]/85 px-2.5 py-1 text-white backdrop-blur-md">
                        <MagnifyingGlassPlus className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                        Zoom
                      </span>
                    </button>
                    <figcaption className="caption-5 px-3 py-2.5 text-[var(--text-muted)]">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          </Reveal>
        )}

        {/* Engineering challenges */}
        <Reveal delay={0.1}>
          <section className="surface-card rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2">
              <Wrench className={`h-5 w-5 ${accent.text}`} weight="regular" aria-hidden="true" />
              <h2 className="heading-5 text-[var(--text-primary)]">Engineering challenges</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {project.challenges.map((ch) => (
                <div
                  key={ch.title}
                  className="surface-elevated rounded-2xl border border-[var(--border-subtle)] p-5"
                >
                  <h3 className="title-4 text-[var(--text-primary)]">{ch.title}</h3>
                  <p className="body-6 mt-2 text-[var(--text-secondary)]">{ch.resolution}</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Quick run snippet + Outcomes */}
        <Reveal delay={0.12}>
          <div className="grid gap-5 lg:grid-cols-12">
            <section className="surface-card rounded-3xl p-6 sm:p-8 lg:col-span-7 space-y-4">
              <h2 className="heading-5 text-[var(--text-primary)]">Key outcomes</h2>
              <ul className="space-y-2.5">
                {project.outcomes.map((item) => (
                  <li key={item} className="body-6 flex items-start gap-2.5 text-[var(--text-secondary)]">
                    <CheckCircle className={`mt-0.5 h-4 w-4 shrink-0 ${accent.text}`} weight="regular" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="caption-2 flex items-start gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-4 py-3 text-[var(--text-secondary)]">
                <Lightbulb className={`mt-0.5 h-4 w-4 shrink-0 ${accent.text}`} weight="regular" aria-hidden="true" />
                <span>
                  <strong className="body-4 text-[var(--text-primary)]">Lesson learned:</strong>{' '}
                  {project.learned}
                </span>
              </p>
            </section>

            <section className="surface-card rounded-3xl p-6 sm:p-8 lg:col-span-5 flex flex-col justify-between gap-4">
              <div>
                <h2 className="heading-5 text-[var(--text-primary)]">Run or reference</h2>
                <p className="caption-2 mt-2 text-[var(--text-muted)]">
                  Quick command or hardware mapping for this project.
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-xl border border-[#1e293b]/15 bg-[#0f172a] px-3 py-3 font-mono caption-5 text-[#e2e8f0]">
                <div className="cmd-scroll min-w-0 overflow-x-auto whitespace-nowrap">
                  <span className="text-[#22d3ee] select-none">$ </span>
                  <span>{project.codeSnippet}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn-press button-xsm inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-white hover:border-[#22d3ee]/60 cursor-pointer"
                >
                  {copiedCmd ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#4ade80]" weight="regular" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </section>
          </div>
        </Reveal>

        {/* Prev / Next case study navigation */}
        <nav aria-label="Adjacent projects" className="grid gap-4 sm:grid-cols-2 pt-2">
          <Link
            to={`/projects/${prevProject.id}`}
            className="surface-card btn-press flex items-center gap-3 rounded-2xl p-5 hover:border-[var(--border-strong)]"
          >
            <ArrowLeft className="h-5 w-5 text-[var(--text-muted)] shrink-0" weight="regular" aria-hidden="true" />
            <div className="min-w-0">
              <p className="caption-5 font-mono text-[var(--text-muted)]">Previous project</p>
              <p className="title-4 truncate text-[var(--text-primary)]">{prevProject.title}</p>
            </div>
          </Link>

          <Link
            to={`/projects/${nextProject.id}`}
            className="surface-card btn-press flex items-center justify-end gap-3 rounded-2xl p-5 text-right hover:border-[var(--border-strong)]"
          >
            <div className="min-w-0">
              <p className="caption-5 font-mono text-[var(--text-muted)]">Next project</p>
              <p className="title-4 truncate text-[var(--text-primary)]">{nextProject.title}</p>
            </div>
            <ArrowRight className="h-5 w-5 text-[var(--text-muted)] shrink-0" weight="regular" aria-hidden="true" />
          </Link>
        </nav>
      </div>

      <Lightbox
        image={selectedIndex !== null ? galleryItems[selectedIndex] : null}
        items={galleryItems}
        currentIndex={selectedIndex ?? 0}
        onNavigate={(nextIndex) => setSelectedIndex(nextIndex)}
        onClose={() => setSelectedIndex(null)}
      />
    </article>
  );
}

export default ProjectDetailPage;
