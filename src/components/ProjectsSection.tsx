import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowSquareOut,
  Check,
  Copy,
  GithubLogo,
  Lightbulb,
  MagnifyingGlassPlus,
  TerminalWindow,
} from '@phosphor-icons/react';
import { portfolio, type ProjectItem } from '../data/portfolio';
import { Lightbox, type LightboxImage } from './Lightbox';
import { ProjectArchitecture } from './ProjectArchitecture';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';

const PROJECT_ACCENTS = [
  { text: 'text-[#0e7490]', dot: 'bg-[#0891b2]', border: 'hover:border-[#0891b2]/50', badge: 'border-[#0891b2]/30 text-[#0e7490]', archBg: 'bg-[#06b6d4]/10' },
  { text: 'text-[#6d28d9]', dot: 'bg-[#7c3aed]', border: 'hover:border-[#7c3aed]/50', badge: 'border-[#7c3aed]/30 text-[#6d28d9]', archBg: 'bg-[#7c3aed]/10' },
  { text: 'text-[#be123c]', dot: 'bg-[#e11d48]', border: 'hover:border-[#e11d48]/50', badge: 'border-[#e11d48]/30 text-[#be123c]', archBg: 'bg-[#f43f5e]/10' },
  { text: 'text-[#b45309]', dot: 'bg-[#d97706]', border: 'hover:border-[#d97706]/50', badge: 'border-[#d97706]/30 text-[#b45309]', archBg: 'bg-[#f59e0b]/10' },
];

function ProjectCard({
  project,
  index,
  onOpenGallery,
}: {
  project: ProjectItem;
  index: number;
  onOpenGallery: (items: LightboxImage[], startIndex: number) => void;
}) {
  const [activeShot, setActiveShot] = useState(0);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const currentShot = project.screenshots[activeShot];
  const accent = PROJECT_ACCENTS[index % PROJECT_ACCENTS.length];

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(project.codeSnippet);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const galleryItems: LightboxImage[] = project.screenshots.map((shot) => ({
    src: shot.src,
    alt: shot.alt,
    title: project.title,
    subtitle: shot.caption,
    width: shot.width,
    height: shot.height,
  }));

  return (
    <Reveal delay={index * 0.05}>
      <TiltCard
        maxTilt={3.5}
        className={`surface-card rounded-2xl p-6 sm:p-8 ${accent.border}`}
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`caption-4 font-mono ${accent.text}`}>
                  0{index + 1} &nbsp; {project.period}
                </span>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline button-xsm inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    <GithubLogo className={`h-4 w-4 ${accent.text}`} weight="regular" aria-hidden="true" />
                    <span>{project.githubLabel ?? 'View repository'}</span>
                    <ArrowSquareOut className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                  </a>
                )}
              </div>

              <h3 className="heading-4 mt-2 text-[var(--text-primary)]">
                <Link
                  to={`/projects/${project.id}`}
                  className="hover:opacity-80 transition-opacity"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="title-4 mt-1 text-[var(--text-muted)]">
                {project.subtitle}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="caption-3 font-mono text-[var(--text-muted)]">
                    Problem
                  </p>
                  <p className="body-6 mt-2 text-[var(--text-secondary)]">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <p className="caption-3 font-mono text-[var(--text-muted)]">
                    Solution
                  </p>
                  <p className="body-6 mt-2 text-[var(--text-secondary)]">
                    {project.solution}
                  </p>
                </div>
              </div>

              <ul
                className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2"
                aria-label={`${project.title} highlights`}
              >
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="body-6 flex items-start gap-2 text-[var(--text-secondary)]"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5">
                <ProjectArchitecture
                  steps={project.architecture}
                  accentText={accent.text}
                  accentBorder={accent.badge.split(' ')[0]}
                  accentBg={accent.archBg}
                  variant="compact"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <ul className="flex flex-wrap gap-2" aria-label={`${project.title} tech stack`}>
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className={`caption-4 rounded-full border bg-[var(--bg-surface-elevated)] px-3 py-1 font-mono ${accent.badge}`}
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/projects/${project.id}`}
                  className={`btn-press button-xsm inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full border bg-[var(--bg-surface-elevated)] px-3.5 py-1.5 ${accent.badge}`}
                >
                  <span>Case study</span>
                  <ArrowRight className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                </Link>
              </div>

              <p className="caption-2 flex items-start gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-4 py-3 text-[var(--text-secondary)]">
                <Lightbulb
                  className={`mt-0.5 h-4 w-4 shrink-0 ${accent.text}`}
                  weight="regular"
                  aria-hidden="true"
                />
                <span>
                  <strong className="body-4 text-[var(--text-primary)]">What I learned:</strong>{' '}
                  {project.learned}
                </span>
              </p>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5 flex flex-col gap-3">
            {currentShot ? (
              <>
                <button
                  type="button"
                  onClick={() => onOpenGallery(galleryItems, activeShot)}
                  className="group relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-left cursor-pointer"
                  aria-label={`Expand screenshot: ${currentShot.caption}`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden flex items-center justify-center p-2">
                    <img
                      src={currentShot.src}
                      alt={currentShot.alt}
                      width={currentShot.width}
                      height={currentShot.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full rounded-lg object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                    />
                  </div>
                  <span className="caption-4 absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#060714]/85 px-2.5 py-1 text-[#f8fafc] backdrop-blur-md">
                    <MagnifyingGlassPlus className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                    Zoom
                  </span>
                </button>

                <div className="flex items-center justify-between gap-2">
                  <p className="caption-5 text-[var(--text-muted)] truncate">
                    {currentShot.caption}
                  </p>
                  {project.screenshots.length > 1 && (
                    <div
                      className="flex items-center gap-1.5 shrink-0"
                      role="tablist"
                      aria-label={`${project.title} screenshots`}
                    >
                      {project.screenshots.map((shot, i) => (
                        <button
                          key={shot.src}
                          type="button"
                          role="tab"
                          aria-selected={i === activeShot}
                          onClick={() => setActiveShot(i)}
                          className={`btn-press button-xsm rounded-full px-2.5 py-1 font-mono border cursor-pointer ${
                            i === activeShot
                              ? `bg-[var(--bg-surface-elevated)] ${accent.badge}`
                              : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          0{i + 1}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex aspect-[16/10] flex-col justify-center rounded-xl border border-[var(--border-subtle)] bg-[#060714] p-6 font-mono caption-4 text-[#d4daf0]">
                <div className="mb-3 flex items-center gap-2 text-[#9aa6cc]">
                  <TerminalWindow className={`h-4 w-4 ${accent.text}`} weight="regular" aria-hidden="true" />
                  <span>{project.id}</span>
                </div>
                <code className={`break-words ${accent.text}`}>{project.codeSnippet}</code>
              </div>
            )}

            <div className="flex items-center justify-between gap-2 rounded-xl border border-[#1e293b]/15 bg-[#0f172a] px-3 py-2.5 font-mono caption-5 text-[#e2e8f0]">
              <div className="cmd-scroll min-w-0 overflow-x-auto whitespace-nowrap">
                <span className="text-[#22d3ee] select-none">$ </span>
                <span>{project.codeSnippet}</span>
              </div>
              <button
                type="button"
                onClick={handleCopySnippet}
                aria-label={copiedCmd ? 'Command copied' : `Copy ${project.title} command`}
                className="btn-press button-xsm inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[#f8fafc] hover:border-[#22d3ee]/60 hover:text-[#67e8f9] cursor-pointer"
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
          </div>
        </div>
      </TiltCard>
    </Reveal>
  );
}

interface ProjectsSectionProps {
  asSection?: boolean;
}

export function ProjectsSection({ asSection = false }: ProjectsSectionProps) {
  const [gallery, setGallery] = useState<{ items: LightboxImage[]; index: number } | null>(null);
  const HeadingTag = asSection ? 'h2' : 'h1';

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className={asSection ? 'py-16 sm:py-20' : 'pt-28 pb-16 sm:pt-32 sm:pb-20'}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <HeadingTag
            id="projects-heading"
            className="heading-3 section-gradient-text"
          >
            Selected engineering work
          </HeadingTag>
          <p className="body-3 mt-3 max-w-[680px] text-[var(--text-muted)]">
            Four focused projects across defensive Python tooling, Java security architecture, IoT telemetry, and embedded hardware.
          </p>
        </Reveal>

        <div className="mt-10 space-y-6">
          {portfolio.projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenGallery={(items, startIndex) => setGallery({ items, index: startIndex })}
            />
          ))}
        </div>
      </div>

      <Lightbox
        image={gallery ? gallery.items[gallery.index] : null}
        items={gallery?.items}
        currentIndex={gallery?.index ?? 0}
        onNavigate={(nextIndex) =>
          setGallery((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
        onClose={() => setGallery(null)}
      />
    </section>
  );
}

export default ProjectsSection;
