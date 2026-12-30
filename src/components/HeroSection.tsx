import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { HERO_STATS, HERO_TAGS, PROFILE, WORKSHOP_INSETS, type HeaderTone } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

const TONE_BG: Record<HeaderTone, string> = {
  yellowblock: 'bg-yellowblock',
  blueblock: 'bg-blueblock',
  mintblock: 'bg-mintblock',
  signal: 'bg-signal',
  lilacblock: 'bg-lilacblock',
  paper: 'bg-paper',
};

interface HeroSectionProps {
  onSeeWork: () => void;
}

type InsetSlot = 'topLeft' | 'bottomRight';

export function HeroSection({ onSeeWork }: HeroSectionProps) {
  const [activeSlot, setActiveSlot] = useState<InsetSlot | null>(null);

  const mainPhoto =
    activeSlot === 'topLeft'
      ? {
          src: WORKSHOP_INSETS.topLeft.src,
          alt: WORKSHOP_INSETS.topLeft.alt,
          title: WORKSHOP_INSETS.topLeft.label,
          objectPos: 'object-center',
        }
      : activeSlot === 'bottomRight'
        ? {
            src: WORKSHOP_INSETS.bottomRight.src,
            alt: WORKSHOP_INSETS.bottomRight.alt,
            title: WORKSHOP_INSETS.bottomRight.label,
            objectPos: 'object-center',
          }
        : {
            src: PROFILE.portraitUrl,
            alt: PROFILE.portraitAlt,
            title: 'Ifeoluwa Akinpelu',
            objectPos: 'object-top',
          };

  const topLeftPhoto =
    activeSlot === 'topLeft'
      ? {
          src: PROFILE.portraitUrl,
          alt: PROFILE.portraitAlt,
          title: 'Ifeoluwa Akinpelu',
          objectPos: 'object-top',
        }
      : {
          src: WORKSHOP_INSETS.topLeft.src,
          alt: WORKSHOP_INSETS.topLeft.alt,
          title: WORKSHOP_INSETS.topLeft.label,
          objectPos: 'object-center',
        };

  const bottomRightPhoto =
    activeSlot === 'bottomRight'
      ? {
          src: PROFILE.portraitUrl,
          alt: PROFILE.portraitAlt,
          title: 'Ifeoluwa Akinpelu',
          objectPos: 'object-top',
        }
      : {
          src: WORKSHOP_INSETS.bottomRight.src,
          alt: WORKSHOP_INSETS.bottomRight.alt,
          title: WORKSHOP_INSETS.bottomRight.label,
          objectPos: 'object-center',
        };

  return (
    <section className="border-b-2 border-ink dot-matrix">
      <div className="max-w-[76.25rem] mx-auto px-4 sm:px-6 py-12 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7 bg-surface border-2 border-ink shadow-brutal-lg p-6 sm:p-8 lg:p-10 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-2">
              {HERO_TAGS.map((tag) => (
                <span
                  key={tag.label}
                  className={`font-mono text-xs font-bold uppercase px-3 py-1 border-2 border-ink text-ink ${TONE_BG[tag.tone]}`}
                >
                  {tag.label}
                </span>
              ))}
            </div>

            <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight text-ink text-balance">
              I design <span className="text-signalink">mechanical parts</span> and build the
              electronics and code around them.
            </h1>

            <p className="font-body text-base sm:text-lg text-muted leading-relaxed max-w-prose">
              I am Ifeoluwa Akinpelu, a 300-Level Mechanical Engineering student at the University
              of Ilorin. I model mechanical parts and assemblies in SolidWorks and pair them with
              Python, embedded sensors, and technical leadership.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                onClick={onSeeWork}
                className="inline-flex items-center gap-2 bg-signal text-ink font-display font-bold text-base px-6 py-3.5 border-2 border-ink shadow-brutal nb-press hover:bg-yellowblock whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <span>See my work</span>
                <ArrowDown className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
              </a>
            </div>

            {/* Chunky Status Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t-2 border-ink">
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className={`${TONE_BG[stat.tone]} border-2 border-ink p-3`}
                >
                  <span
                    className={`font-mono text-xs uppercase block ${
                      stat.tone === 'mintblock' ? 'text-ink' : 'text-muted'
                    }`}
                  >
                    {stat.label}
                  </span>
                  <span className="font-display font-black text-xl text-ink tabular-nums">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Real Portrait Frame + Stamp */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="group relative bg-blueblock border-2 border-ink shadow-brutal-lg p-5 sm:p-6">
              {/* Geometric Corner Badge */}
              <div className="absolute -top-4 -right-2 sm:-right-4 bg-yellowblock border-2 border-ink shadow-brutal-sm px-3 py-1 font-mono text-xs font-bold uppercase text-ink rotate-2 z-10 whitespace-nowrap transition-transform duration-150 ease-out group-hover:-rotate-2 group-hover:scale-105">
                {PROFILE.badge}
              </div>

              <div className="relative">
                <div className="bg-surface border-2 border-ink aspect-[4/5] relative overflow-hidden">
                  <ResilientImage
                    key={mainPhoto.src}
                    src={mainPhoto.src}
                    alt={mainPhoto.alt}
                    fallbackTitle={mainPhoto.title}
                    fallbackSubtitle="Mechanical Engineering · UNILORIN"
                    fallbackTone="bg-yellowblock"
                    fallbackIcon="box"
                    className={`nb-card-snap w-full h-full object-cover ${mainPhoto.objectPos}`}
                  />
                </div>

                {/* Top-Left Corner Workshop Inset */}
                <button
                  type="button"
                  aria-pressed={activeSlot === 'topLeft'}
                  aria-label={`Swap ${WORKSHOP_INSETS.topLeft.label} with main portrait`}
                  onMouseEnter={() => setActiveSlot('topLeft')}
                  onMouseLeave={() => setActiveSlot(null)}
                  onFocus={() => setActiveSlot('topLeft')}
                  onBlur={() => setActiveSlot(null)}
                  onClick={() => setActiveSlot((prev) => (prev === 'topLeft' ? null : 'topLeft'))}
                  className={`absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-24 sm:w-28 aspect-[3/4] bg-surface border-2 border-ink shadow-brutal overflow-hidden z-10 transition-transform duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                    activeSlot === 'topLeft'
                      ? 'rotate-0 scale-105'
                      : '-rotate-6 hover:rotate-0 hover:scale-105'
                  }`}
                >
                  <ResilientImage
                    key={topLeftPhoto.src}
                    src={topLeftPhoto.src}
                    alt={topLeftPhoto.alt}
                    fallbackTitle={topLeftPhoto.title}
                    fallbackTone="bg-yellowblock"
                    fallbackIcon="carpenter"
                    className={`w-full h-full object-cover ${topLeftPhoto.objectPos}`}
                  />
                </button>

                {/* Bottom-Right Corner Workshop Inset */}
                <button
                  type="button"
                  aria-pressed={activeSlot === 'bottomRight'}
                  aria-label={`Swap ${WORKSHOP_INSETS.bottomRight.label} with main portrait`}
                  onMouseEnter={() => setActiveSlot('bottomRight')}
                  onMouseLeave={() => setActiveSlot(null)}
                  onFocus={() => setActiveSlot('bottomRight')}
                  onBlur={() => setActiveSlot(null)}
                  onClick={() =>
                    setActiveSlot((prev) => (prev === 'bottomRight' ? null : 'bottomRight'))
                  }
                  className={`absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 w-24 sm:w-28 aspect-[3/4] bg-surface border-2 border-ink shadow-brutal overflow-hidden z-10 transition-transform duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                    activeSlot === 'bottomRight'
                      ? 'rotate-0 scale-105'
                      : 'rotate-6 hover:rotate-0 hover:scale-105'
                  }`}
                >
                  <ResilientImage
                    key={bottomRightPhoto.src}
                    src={bottomRightPhoto.src}
                    alt={bottomRightPhoto.alt}
                    fallbackTitle={bottomRightPhoto.title}
                    fallbackTone="bg-mintblock"
                    fallbackIcon="carpenter"
                    className={`w-full h-full object-cover ${bottomRightPhoto.objectPos}`}
                  />
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between font-mono text-xs font-bold text-ink">
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:bg-yellowblock px-1 py-0.5 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
