import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import {
  CERTIFICATIONS,
  EXPERIENCE_CREDENTIAL_MAP,
  EXPERIENCE_ITEMS,
  type CertificationItem,
  type HeaderTone,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

const TONE_BG: Record<HeaderTone, string> = {
  yellowblock: 'bg-yellowblock',
  blueblock: 'bg-blueblock',
  mintblock: 'bg-mintblock',
  signal: 'bg-signal',
  lilacblock: 'bg-lilacblock',
  paper: 'bg-paper',
};

interface ExperienceSectionProps {
  onSelectCertificate: (cert: CertificationItem) => void;
}

export function ExperienceSection({ onSelectCertificate }: ExperienceSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(EXPERIENCE_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const openCertificateFor = (experienceId: string) => {
    const certId = EXPERIENCE_CREDENTIAL_MAP[experienceId];
    if (!certId) return;
    const match = CERTIFICATIONS.find((cert) => cert.id === certId);
    if (match) onSelectCertificate(match);
  };

  return (
    <section
      id="experience"
      className="scroll-mt-20 py-16 lg:py-20 bg-surface border-b-2 border-ink"
    >
      <div className="max-w-[76.25rem] mx-auto px-4 sm:px-6 flex flex-col gap-8">
        <Reveal>
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs font-bold uppercase px-2.5 py-1 bg-mintblock border-2 border-ink self-start text-ink">
              03 / EXPERIENCE
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl leading-none tracking-tight text-ink">
              Roles and <span className="text-signalink">training.</span>
            </h2>
          </div>
        </Reveal>

        <div className="flex flex-col gap-4">
          {EXPERIENCE_ITEMS.map((item, idx) => {
            const isExpanded = expandedId === item.id;
            const hasCertificate = Boolean(EXPERIENCE_CREDENTIAL_MAP[item.id]);
            return (
              <Reveal key={item.id} delayMs={Math.min(idx, 6) * 35}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-start">
                <span className="md:col-span-3 md:pt-4 font-mono text-xs font-bold uppercase text-muted tabular-nums">
                  {item.period}
                </span>

                <div className="md:col-span-9 border-2 border-ink shadow-brutal overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleItem(item.id)}
                    className={`w-full ${TONE_BG[item.tone]} px-5 py-3.5 flex items-center justify-between gap-4 text-left font-display font-bold text-base text-ink cursor-pointer transition-colors hover:brightness-[0.98] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-ink`}
                  >
                    <span>{item.title}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-ink shrink-0 transition-transform duration-150 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                  </button>

                  {isExpanded && (
                    <div className="nb-card-snap bg-surface border-t-2 border-ink px-5 py-4 flex flex-col gap-3">
                      <p className="font-body text-sm text-muted leading-relaxed">
                        {item.summary}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-ink">
                          <span className="font-bold text-signalink uppercase">
                            {item.organization}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.focus.join(' · ')}</span>
                        </div>

                        {hasCertificate && (
                          <button
                            type="button"
                            onClick={() => openCertificateFor(item.id)}
                            className="inline-flex items-center gap-1 bg-paper text-ink font-mono text-xs font-bold uppercase px-3 py-1.5 border-2 border-ink shadow-brutal-sm hover:bg-yellowblock nb-press whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>View Certificate</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
