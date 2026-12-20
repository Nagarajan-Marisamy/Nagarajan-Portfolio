import { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Lightbulb, Maximize2, Terminal } from 'lucide-react';
import { portfolio, type ProjectItem } from '../data/portfolio';
import { Lightbox, type LightboxImage } from './Lightbox';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';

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
        maxTilt={4}
        className="surface-card rounded-2xl p-6 sm:p-7 hover:border-[var(--border-accent)]"
      >
        <div className="grid gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left: Details */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-[var(--accent-strong)]">
                  0{index + 1} · {project.period}
                </span>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-strong)]"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{project.githubLabel ?? 'GitHub'}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>

              <h3 className="mt-2 text-xl font-bold tracking-tight text-[var(--text-primary)]">
                {project.title}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-[var(--text-muted)]">
                {project.subtitle}
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Problem
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Solution
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.solution}
                  </p>
                </div>
              </div>

              <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2" aria-label={`${project.title} highlights`}>
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <ul className="flex flex-wrap gap-2" aria-label={`${project.title} tech stack`}>
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <p className="flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]/70 px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
                <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[var(--text-primary)]">What I learned:</strong>{' '}
                  {project.learned}
                </span>
              </p>
            </div>
          </div>

          {/* Right: Screenshots or clean code placeholder */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {currentShot ? (
              <>
                <button
                  type="button"
                  onClick={() => onOpenGallery(galleryItems, activeShot)}
                  className="group relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-left cursor-pointer"
                  aria-label={`Expand screenshot: ${currentShot.caption}`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--bg-surface-elevated)] flex items-center justify-center">
                    <img
                      src={currentShot.src}
                      alt={currentShot.alt}
                      width={currentShot.width}
                      height={currentShot.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-md bg-[#060E1A]/75 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    Zoom
                  </span>
                </button>

                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-[var(--text-muted)] truncate">
                    {currentShot.caption}
                  </p>
                  {project.screenshots.length > 1 && (
                    <div className="flex items-center gap-1.5 shrink-0" role="tablist" aria-label={`${project.title} screenshots`}>
                      {project.screenshots.map((shot, i) => (
                        <button
                          key={shot.src}
                          type="button"
                          role="tab"
                          aria-selected={i === activeShot}
                          onClick={() => setActiveShot(i)}
                          className={`btn-press rounded-md px-2 py-1 font-mono text-[11px] border cursor-pointer ${
                            i === activeShot
                              ? 'border-[var(--accent)] bg-[var(--accent)]/12 text-[var(--accent-strong)]'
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
              <div className="flex aspect-[16/10] flex-col justify-center rounded-xl border border-[var(--border-subtle)] bg-[#060E1A] p-5 font-mono text-xs text-slate-300">
                <div className="mb-3 flex items-center gap-1.5 text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-[#14B8A6]" aria-hidden="true" />
                  <span>{project.id}</span>
                </div>
                <code className="break-words text-[#5EEAD4]">{project.codeSnippet}</code>
              </div>
            )}

            <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[#060E1A] px-3.5 py-2 font-mono text-[11px] text-slate-300">
              <div className="min-w-0 overflow-x-auto whitespace-nowrap">
                <span className="text-[#14B8A6] select-none">$ </span>
                <span>{project.codeSnippet}</span>
              </div>
              <button
                type="button"
                onClick={handleCopySnippet}
                aria-label={copiedCmd ? 'Copied command' : `Copy ${project.title} command`}
                className="btn-press inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-700 bg-slate-900/90 px-2 py-1 text-[10px] text-slate-200 hover:border-[#14B8A6] hover:text-[#5EEAD4] cursor-pointer"
              >
                {copiedCmd ? (
                  <>
                    <Check className="h-3 w-3 text-[#4ADE80]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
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

export function ProjectsSection() {
  const [gallery, setGallery] = useState<{ items: LightboxImage[]; index: number } | null>(null);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
            Projects
          </p>
          <h1
            id="projects-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Selected engineering work
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-muted)]">
            Four focused projects spanning defensive Python tooling, Java security architecture, IoT telemetry, and embedded hardware.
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
