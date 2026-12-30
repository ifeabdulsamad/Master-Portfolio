import { useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Box,
  ChevronDown,
  Code2,
  Cpu,
  Cuboid,
  DraftingCompass,
  FileCode2,
  GitBranch,
  Hammer,
  Layers,
  Radio,
  Settings,
  Table2,
  Terminal,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  LEADERSHIP_ITEMS,
  MECHANICAL_TOOLS,
  SOFTWARE_TOOLS,
  type CertificationItem,
  type CredentialFilter,
  type HeaderTone,
  type ProjectFilter,
  type ToolItem,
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

interface CapabilitiesSectionProps {
  onFilterProjects: (filter: ProjectFilter) => void;
  onSelectCertificate: (cert: CertificationItem) => void;
}

function renderToolIcon(iconName: ToolItem['iconName'], colorClass: string) {
  const props = { className: `w-[18px] h-[18px] ${colorClass} shrink-0`, strokeWidth: 2 };
  switch (iconName) {
    case 'box':
      return <Box {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'settings':
      return <Settings {...props} />;
    case 'drafting-compass':
      return <DraftingCompass {...props} />;
    case 'cuboid':
      return <Cuboid {...props} />;
    case 'activity':
      return <Activity {...props} />;
    case 'hammer':
      return <Hammer {...props} />;
    case 'code-2':
      return <Code2 {...props} />;
    case 'table-2':
      return <Table2 {...props} />;
    case 'terminal':
      return <Terminal {...props} />;
    case 'file-code-2':
      return <FileCode2 {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
    case 'radio':
      return <Radio {...props} />;
    case 'git-branch':
    default:
      return <GitBranch {...props} />;
  }
}

export function CapabilitiesSection({
  onFilterProjects,
  onSelectCertificate,
}: CapabilitiesSectionProps) {
  const [showCertGallery, setShowCertGallery] = useState(true);
  const [credentialFilter, setCredentialFilter] = useState<CredentialFilter>('all');
  const [showAllCerts, setShowAllCerts] = useState(false);

  const trainingCount = CERTIFICATIONS.filter((c) => c.group === 'training').length;
  const serviceCount = CERTIFICATIONS.filter((c) => c.group === 'service').length;

  const visibleCredentials =
    credentialFilter === 'all'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.group === credentialFilter);

  const displayedCredentials = showAllCerts
    ? visibleCredentials
    : visibleCredentials.slice(0, 6);

  const handleFilterChange = (filter: CredentialFilter) => {
    setCredentialFilter(filter);
    setShowAllCerts(false);
  };

  const openLinkedCertificate = (id: string) => {
    const match = CERTIFICATIONS.find((cert) => cert.id === id);
    if (match) onSelectCertificate(match);
  };

  return (
    <section
      id="capabilities"
      className="scroll-mt-20 py-16 lg:py-20 bg-paper border-b-2 border-ink"
    >
      <div className="max-w-[76.25rem] mx-auto px-4 sm:px-6 flex flex-col gap-12">
        {/* Engineering Stack Header */}
        <Reveal>
          <div className="flex flex-col gap-4 max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase px-2.5 py-1 bg-mintblock border-2 border-ink self-start text-ink">
              04 / ENGINEERING STACK
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-7xl leading-none tracking-tight text-ink">
              Built with the
              <br />
              <span className="text-signalink">right tools.</span>
            </h2>
            <p className="font-body text-base text-muted leading-relaxed">
              Mechanical CAD and physical fabrication first, backed by Python, embedded hardware, and
              data analysis.
            </p>
          </div>
        </Reveal>

        {/* Horizontal Tool Strips */}
        <div className="flex flex-col gap-6">
          {/* Strip 1: Mechanical & CAD */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold uppercase text-signalink tracking-wider">
                MECHANICAL &amp; CAD
              </span>
              <span className="font-mono text-xs text-muted uppercase">CORE DISCIPLINE</span>
            </div>
            <div className="bg-surface border-2 border-ink shadow-brutal grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7">
              {MECHANICAL_TOOLS.map((tool, index) => (
                <button
                  key={tool.name}
                  type="button"
                  title={`${tool.name}: ${tool.note} — Click to filter projects`}
                  onClick={() => onFilterProjects(tool.filterTarget)}
                  className={`px-3.5 py-4 flex items-center gap-2.5 text-left transition-colors ${
                    tool.filterTarget === 'mechanical'
                      ? 'hover:bg-yellowblock'
                      : 'hover:bg-blueblock'
                  } cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-ink ${
                    index > 0 ? 'lg:border-l-2 lg:border-ink' : ''
                  } ${index % 2 === 1 ? 'border-l-2 border-ink' : ''} ${
                    index % 4 === 0 ? 'sm:border-l-0' : 'sm:border-l-2 sm:border-ink'
                  } ${index >= 2 && index < 4 ? 'border-t-2 border-ink sm:border-t-0' : ''} ${
                    index >= 4 ? 'border-t-2 border-ink lg:border-t-0' : ''
                  }`}
                >
                  {renderToolIcon(tool.iconName, 'text-signalink')}
                  <span className="font-mono text-xs font-bold uppercase text-ink truncate">
                    {tool.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Strip 2: Software, AI & Embedded */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold uppercase text-ink tracking-wider">
                SOFTWARE · AI · EMBEDDED
              </span>
              <span className="font-mono text-xs text-muted uppercase">SUPPORTING STACK</span>
            </div>
            <div className="bg-surface border-2 border-ink shadow-brutal grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7">
              {SOFTWARE_TOOLS.map((tool, index) => (
                <button
                  key={tool.name}
                  type="button"
                  title={`${tool.name}: ${tool.note} — Click to filter projects`}
                  onClick={() => onFilterProjects(tool.filterTarget)}
                  className={`px-3.5 py-4 flex items-center gap-2.5 text-left transition-colors hover:bg-blueblock cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-ink ${
                    index > 0 ? 'lg:border-l-2 lg:border-ink' : ''
                  } ${index % 2 === 1 ? 'border-l-2 border-ink' : ''} ${
                    index % 4 === 0 ? 'sm:border-l-0' : 'sm:border-l-2 sm:border-ink'
                  } ${index >= 2 && index < 4 ? 'border-t-2 border-ink sm:border-t-0' : ''} ${
                    index >= 4 ? 'border-t-2 border-ink lg:border-t-0' : ''
                  }`}
                >
                  {renderToolIcon(tool.iconName, 'text-ink')}
                  <span className="font-mono text-xs font-bold uppercase text-ink truncate">
                    {tool.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications Summary + Leadership */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          <div className="lg:col-span-5 bg-yellowblock border-2 border-ink shadow-brutal-lg p-7 flex flex-col justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-bold uppercase px-2.5 py-1 bg-surface border-2 border-ink inline-block mb-4 text-ink">
                VERIFIED TRAINING
              </span>
              <h3 className="font-display font-black text-3xl leading-tight mb-3 text-ink">
                Certifications &amp; Credentials
              </h3>
              <p className="font-body text-sm text-ink leading-relaxed">
                MIT Open Learning (Data Analytics &amp; ML, Universal AI), NASA Open Science
                Essentials, Softrays AutoCAD (2D &amp; 3D), YALI Renewable Energy, Unilever Design
                Thinking, NSBE × RAIN UI/UX, NSBE × NJTD Technical Writing, plus {serviceCount}{' '}
                verified leadership and volunteering records.
              </p>
            </div>

            <div className="pt-3 border-t-2 border-ink flex items-center justify-between gap-3">
              <span className="font-mono text-xs font-bold uppercase text-ink tabular-nums">
                {CERTIFICATIONS.length} VERIFIED RECORDS
              </span>
              <button
                type="button"
                aria-expanded={showCertGallery}
                onClick={() => setShowCertGallery((prev) => !prev)}
                className="inline-flex items-center gap-1 font-mono text-xs font-bold uppercase text-ink underline hover:bg-surface px-1.5 py-0.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{showCertGallery ? 'Hide gallery' : 'View gallery'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${showCertGallery ? 'rotate-180' : ''}`}
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <div id="leadership" className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-xs font-bold uppercase px-2.5 py-1 bg-blueblock border-2 border-ink text-ink">
                05 / LEADERSHIP
              </span>
              <h2 className="font-display font-black text-3xl md:text-4xl tracking-tight text-ink">
                Community &amp; Outreach
              </h2>
            </div>

            <div className="bg-surface border-2 border-ink shadow-brutal-lg divide-y-2 divide-ink">
              {LEADERSHIP_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-signalink">
                      {item.period}
                    </span>
                    <h3 className="font-display font-extrabold text-base text-ink mt-0.5">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm text-muted mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {item.credentialId && (
                    <button
                      type="button"
                      onClick={() => openLinkedCertificate(item.credentialId!)}
                      className="inline-flex items-center gap-1 bg-paper text-ink font-mono text-xs font-bold uppercase px-3 py-1.5 border-2 border-ink hover:bg-yellowblock transition-colors self-start sm:self-center shrink-0 whitespace-nowrap cursor-pointer"
                    >
                      <span>Certificate</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Verified Certificates & Service Proof Gallery */}
        {showCertGallery && (
          <div id="certificates" className="scroll-mt-24 pt-2 flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t-2 border-ink pt-8">
              <div>
                <h3 className="font-display font-black text-2xl sm:text-3xl text-ink">
                  Verified Certificate Gallery
                </h3>
                <p className="font-body text-sm text-muted mt-1">
                  Click any certificate or ambassador badge to inspect it full size.
                </p>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter certificates">
                <button
                  type="button"
                  aria-pressed={credentialFilter === 'all'}
                  onClick={() => handleFilterChange('all')}
                  className={`font-mono text-xs font-bold uppercase px-3.5 py-2 border-2 border-ink shadow-brutal-sm nb-press cursor-pointer whitespace-nowrap ${
                    credentialFilter === 'all'
                      ? 'bg-ink text-surface'
                      : 'bg-surface text-ink hover:bg-yellowblock'
                  }`}
                >
                  All ({CERTIFICATIONS.length})
                </button>
                <button
                  type="button"
                  aria-pressed={credentialFilter === 'training'}
                  onClick={() => handleFilterChange('training')}
                  className={`font-mono text-xs font-bold uppercase px-3.5 py-2 border-2 border-ink shadow-brutal-sm nb-press cursor-pointer whitespace-nowrap ${
                    credentialFilter === 'training'
                      ? 'bg-ink text-surface'
                      : 'bg-surface text-ink hover:bg-blueblock'
                  }`}
                >
                  Training &amp; CAD ({trainingCount})
                </button>
                <button
                  type="button"
                  aria-pressed={credentialFilter === 'service'}
                  onClick={() => handleFilterChange('service')}
                  className={`font-mono text-xs font-bold uppercase px-3.5 py-2 border-2 border-ink shadow-brutal-sm nb-press cursor-pointer whitespace-nowrap ${
                    credentialFilter === 'service'
                      ? 'bg-ink text-surface'
                      : 'bg-surface text-ink hover:bg-mintblock'
                  }`}
                >
                  Leadership &amp; Volunteering ({serviceCount})
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {displayedCredentials.map((cert, index) => (
                <button
                  key={`${credentialFilter}-${cert.id}`}
                  type="button"
                  style={{ animationDelay: `${Math.min(index, 8) * 30}ms` }}
                  onClick={() => onSelectCertificate(cert)}
                  className="nb-card-snap group text-left bg-surface border-2 border-ink shadow-brutal flex flex-col justify-between transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg active:translate-x-[2px] active:translate-y-[2px] active:shadow-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <div className="w-full">
                    <div
                      className={`${TONE_BG[cert.tone]} border-b-2 border-ink px-3.5 py-2 flex items-center justify-between gap-2`}
                    >
                      <span className="font-mono text-[11px] font-bold uppercase text-ink truncate">
                        {cert.category}
                      </span>
                      <span className="font-mono text-[11px] font-bold uppercase text-ink whitespace-nowrap shrink-0 tabular-nums">
                        {cert.date}
                      </span>
                    </div>

                    <div className="h-40 bg-paper border-b-2 border-ink p-2 flex items-center justify-center overflow-hidden">
                      <ResilientImage
                        src={cert.imageUrl}
                        alt={cert.imageAlt}
                        fallbackTitle={cert.institution}
                        fallbackSubtitle={cert.programme}
                        fallbackTone={TONE_BG[cert.tone]}
                        className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <div className="p-4 flex items-start justify-between gap-3 w-full">
                    <div className="min-w-0">
                      <span className="font-mono text-[11px] font-bold uppercase text-signalink block truncate">
                        {cert.institution}
                      </span>
                      <h4 className="font-display font-bold text-sm leading-snug text-ink mt-0.5">
                        {cert.programme}
                      </h4>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-ink shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              ))}
            </div>

            {visibleCredentials.length > 6 && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  aria-expanded={showAllCerts}
                  onClick={() => setShowAllCerts((prev) => !prev)}
                  className="inline-flex items-center gap-2 bg-surface text-ink font-mono text-xs font-bold uppercase px-5 py-2.5 border-2 border-ink shadow-brutal-sm hover:bg-yellowblock nb-press cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span>
                    {showAllCerts
                      ? 'Show top 6'
                      : `Show all ${visibleCredentials.length} credentials`}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${showAllCerts ? 'rotate-180' : ''}`}
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
