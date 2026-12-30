import { ArrowUpRight, Cpu, Hammer, Shield } from 'lucide-react';
import {
  PROJECTS,
  type HeaderTone,
  type ProjectFilter,
  type ProjectItem,
} from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

const TONE_BG: Record<HeaderTone, string> = {
  yellowblock: 'bg-yellowblock',
  blueblock: 'bg-blueblock',
  mintblock: 'bg-mintblock',
  signal: 'bg-signal',
  lilacblock: 'bg-lilacblock',
  paper: 'bg-paper',
};

const FILTER_OPTIONS: {
  id: ProjectFilter;
  label: string;
  hoverBg: string;
}[] = [
  { id: 'all', label: 'All', hoverBg: 'hover:bg-paper' },
  { id: 'mechanical', label: 'Mechanical', hoverBg: 'hover:bg-yellowblock' },
  { id: 'ai', label: 'AI & Embedded', hoverBg: 'hover:bg-mintblock' },
  { id: 'software', label: 'Software', hoverBg: 'hover:bg-blueblock' },
];

interface ProjectsSectionProps {
  activeFilter: ProjectFilter;
  onFilterChange: (filter: ProjectFilter) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({
  activeFilter,
  onFilterChange,
  onSelectProject,
}: ProjectsSectionProps) {
  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const countFor = (filter: ProjectFilter) =>
    filter === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.category === filter).length;

  const renderBlueprintIcon = (project: ProjectItem) => {
    const iconProps = { className: 'w-6 h-6 text-ink', strokeWidth: 2 };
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
    <section id="projects" className="scroll-mt-20 py-16 lg:py-20 border-b-2 border-ink bg-surface">
      <div className="max-w-[76.25rem] mx-auto px-4 sm:px-6 flex flex-col gap-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="font-mono text-xs font-bold uppercase px-2.5 py-1 bg-lilacblock border-2 border-ink inline-block mb-4 text-ink">
                01 / PROJECTS
              </span>
              <h2 className="font-display font-black text-4xl sm:text-5xl md:text-7xl leading-none tracking-tight text-ink">
                Things I&apos;ve
                <br />
                <span className="text-signalink">built.</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onFilterChange(option.id)}
                    className={`font-mono text-xs font-bold uppercase px-4 py-2 border-2 border-ink shadow-brutal-sm nb-press whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                      isActive
                        ? 'bg-ink text-surface'
                        : `bg-surface text-ink ${option.hoverBg}`
                    }`}
                  >
                    {option.label} ({countFor(option.id)})
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Corner-Bracketed Showcase Frame */}
        <div className="relative border-2 border-ink bg-paper p-5 sm:p-8 shadow-brutal-lg">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-signal border-2 border-ink px-4 py-0.5 font-mono text-xs font-bold uppercase text-ink shadow-brutal-sm whitespace-nowrap">
            IFEOLUWA · WORKSHOP
          </div>
          {/* Bold Corner Accents */}
          <span
            className="pointer-events-none absolute -top-1.5 -left-1.5 w-4 h-4 border-t-4 border-l-4 border-signal"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -top-1.5 -right-1.5 w-4 h-4 border-t-4 border-r-4 border-signal"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-4 border-l-4 border-signal"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-4 border-r-4 border-signal"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
            {filteredProjects.map((project, index) => (
              <article
                key={`${activeFilter}-${project.id}`}
                style={{ animationDelay: `${Math.min(index, 6) * 35}ms` }}
                className="nb-card-snap group bg-surface border-2 border-ink shadow-brutal flex flex-col justify-between transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                <div>
                  <div
                    className={`${TONE_BG[project.headerTone]} border-b-2 border-ink px-4 py-2.5 flex items-center justify-between`}
                  >
                    <span className="font-mono text-xs font-bold uppercase text-ink">
                      {project.headerLabel}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-2.5 h-2.5 bg-ink ${
                        project.markerShape === 'circle' ? 'rounded-full' : ''
                      }`}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Inspect ${project.title} details`}
                    className="w-full text-left block cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-ink"
                  >
                    {project.imageUrl ? (
                      <div
                        className={`h-36 border-b-2 border-ink overflow-hidden ${
                          project.imageFit === 'contain' ? 'bg-surface' : 'bg-paper'
                        }`}
                      >
                        <ResilientImage
                          src={project.imageUrl}
                          alt={project.imageAlt ?? project.title}
                          fallbackTitle={project.title}
                          fallbackSubtitle={project.footerLabel}
                          fallbackTone={TONE_BG[project.headerTone]}
                          className={`w-full h-full transition-transform duration-200 group-hover:scale-[1.03] ${
                            project.imageFit === 'contain'
                              ? 'object-contain p-1.5'
                              : project.imageFit === 'cover-top'
                                ? 'object-cover object-top'
                                : 'object-cover'
                          }`}
                        />
                      </div>
                    ) : (
                      <div className="h-36 blueprint-grid bg-paper border-b-2 border-ink flex items-center justify-center">
                        <div
                          className={`w-12 h-12 ${TONE_BG[project.headerTone]} border-2 border-ink shadow-brutal-sm flex items-center justify-center transition-transform duration-150 group-hover:scale-105`}
                        >
                          {renderBlueprintIcon(project)}
                        </div>
                      </div>
                    )}

                    <div className="p-6 flex flex-col gap-2.5">
                      <span className="font-mono text-xs font-bold text-signalink uppercase">
                        {project.kicker}
                      </span>
                      <h3 className="font-display font-black text-xl leading-tight text-ink group-hover:text-signalink transition-colors">
                        {project.title}
                      </h3>
                      <p className="font-body text-sm text-muted leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                  </button>
                </div>

                <footer className="px-6 py-3.5 border-t-2 border-ink bg-paper flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-muted truncate">
                    {project.footerLabel}
                  </span>
                  {project.externalUrl ? (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs font-bold text-ink underline hover:bg-lilacblock px-1 py-0.5 whitespace-nowrap shrink-0 transition-colors"
                    >
                      {project.externalLabel ?? 'Live ↗'}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-0.5 font-mono text-xs font-bold text-ink underline hover:bg-yellowblock px-1 py-0.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </footer>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
