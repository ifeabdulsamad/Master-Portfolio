import { useCallback, useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Cpu, Hammer, Shield, X } from 'lucide-react';
import { type HeaderTone, type ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

const TONE_BG: Record<HeaderTone, string> = {
  yellowblock: 'bg-yellowblock',
  blueblock: 'bg-blueblock',
  mintblock: 'bg-mintblock',
  signal: 'bg-signal',
  lilacblock: 'bg-lilacblock',
  paper: 'bg-paper',
};

interface ProjectModalProps {
  project: ProjectItem | null;
  projects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectModal({
  project,
  projects,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  const currentIndex = project ? projects.findIndex((p) => p.id === project.id) : -1;

  const handlePrev = useCallback(() => {
    if (currentIndex === -1) return;
    const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
    onSelectProject(projects[prevIndex]);
  }, [currentIndex, onSelectProject, projects]);

  const handleNext = useCallback(() => {
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + 1) % projects.length;
    onSelectProject(projects[nextIndex]);
  }, [currentIndex, onSelectProject, projects]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') handlePrev();
      if (event.key === 'ArrowRight') handleNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleNext, handlePrev, onClose, project]);

  if (!project) return null;

  const renderBlueprintIcon = () => {
    const iconProps = { className: 'w-9 h-9 text-ink', strokeWidth: 2 };
    switch (project.blueprintIcon) {
      case 'carpenter':
        return <Hammer {...iconProps} />;
      case 'memory':
        return <Cpu {...iconProps} />;
      case 'shield':
      default:
        return <Shield {...iconProps} />;
    }
  };

  return (
    <div
      className="nb-overlay-in fixed inset-0 z-50 bg-ink/75 p-4 sm:p-6 flex items-center justify-center overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="nb-modal-snap w-full max-w-3xl bg-surface border-2 border-ink shadow-brutal-lg overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div
          className={`${TONE_BG[project.headerTone]} border-b-2 border-ink px-5 py-3 flex items-center justify-between gap-4`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              aria-hidden="true"
              className={`w-2.5 h-2.5 bg-ink shrink-0 ${
                project.markerShape === 'circle' ? 'rounded-full' : ''
              }`}
            />
            <span className="font-mono text-xs font-bold uppercase text-ink truncate">
              {project.headerLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-9 h-9 bg-surface border-2 border-ink shadow-brutal-sm flex items-center justify-center hover:bg-signal nb-press shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <X className="w-4 h-4 text-ink" strokeWidth={2.5} />
          </button>
        </div>

        {/* Media Frame */}
        <div
          className={`border-b-2 border-ink ${
            project.imageFit === 'contain' ? 'bg-surface' : 'bg-paper'
          }`}
        >
          {project.imageUrl ? (
            <div className="aspect-[16/9] w-full overflow-hidden">
              <ResilientImage
                src={project.imageUrl}
                alt={project.imageAlt ?? project.title}
                fallbackTitle={project.title}
                fallbackSubtitle={project.footerLabel}
                fallbackTone={TONE_BG[project.headerTone]}
                className={`w-full h-full ${
                  project.imageFit === 'contain'
                    ? 'object-contain p-3'
                    : project.imageFit === 'cover-top'
                      ? 'object-cover object-top'
                      : 'object-cover'
                }`}
              />
            </div>
          ) : (
            <div className="h-48 sm:h-56 blueprint-grid flex flex-col items-center justify-center gap-3 p-6">
              <div
                className={`w-16 h-16 ${TONE_BG[project.headerTone]} border-2 border-ink shadow-brutal flex items-center justify-center`}
              >
                {renderBlueprintIcon()}
              </div>
              <span className="font-mono text-xs font-bold uppercase text-muted">
                {project.footerLabel}
              </span>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-bold text-signalink uppercase">
              {project.kicker}
            </span>
            <h3
              id="project-modal-title"
              className="font-display font-black text-2xl sm:text-3xl leading-tight text-ink"
            >
              {project.title}
            </h3>
            <p className="font-body text-base text-muted leading-relaxed">
              {project.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t-2 border-b-2 border-ink py-4">
            <div>
              <span className="font-mono text-xs uppercase text-muted block">Role</span>
              <span className="font-body text-sm font-semibold text-ink mt-0.5 block">
                {project.role}
              </span>
            </div>
            <div>
              <span className="font-mono text-xs uppercase text-muted block">Status</span>
              <span className="font-body text-sm font-semibold text-ink mt-0.5 block">
                {project.status}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="font-mono text-xs font-bold uppercase text-ink">
              Key Work
            </span>
            <ul className="space-y-2">
              {project.details.map((line) => (
                <li key={line} className="flex items-start gap-2.5 font-body text-sm text-muted">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 bg-signal border border-ink mt-1.5 shrink-0"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <span className="font-mono text-xs text-muted">
              Tools: <strong className="text-ink">{project.tools.join(' · ')}</strong>
            </span>

            {project.externalUrl && (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-lilacblock text-ink font-mono text-xs font-bold uppercase px-4 py-2.5 border-2 border-ink shadow-brutal-sm hover:bg-yellowblock transition-colors whitespace-nowrap"
              >
                <span>{project.externalLabel ?? 'Open Project'}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="bg-paper border-t-2 border-ink px-5 py-3.5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handlePrev}
            className="inline-flex items-center gap-1.5 bg-surface text-ink font-mono text-xs font-bold uppercase px-3.5 py-2 border-2 border-ink shadow-brutal-sm hover:bg-yellowblock nb-press cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
            <span>Prev</span>
          </button>

          <span className="font-mono text-xs font-bold text-muted tabular-nums">
            {currentIndex + 1} / {projects.length}
          </span>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 bg-surface text-ink font-mono text-xs font-bold uppercase px-3.5 py-2 border-2 border-ink shadow-brutal-sm hover:bg-yellowblock nb-press cursor-pointer whitespace-nowrap"
          >
            <span>Next</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
