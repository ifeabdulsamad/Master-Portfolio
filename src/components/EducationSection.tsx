import { useState } from 'react';
import { EDUCATION_LEVELS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function EducationSection() {
  const [selectedLevel, setSelectedLevel] = useState<string>('300');
  const activeLevel =
    EDUCATION_LEVELS.find((lvl) => lvl.level === selectedLevel) ?? EDUCATION_LEVELS[2];

  return (
    <section
      id="education"
      className="scroll-mt-20 py-16 lg:py-20 bg-paper border-b-2 border-ink"
    >
      <div className="max-w-[76.25rem] mx-auto px-4 sm:px-6 flex flex-col gap-8">
        <Reveal>
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs font-bold uppercase px-2.5 py-1 bg-blueblock border-2 border-ink self-start text-ink">
              02 / EDUCATION
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl leading-none tracking-tight text-ink">
              Where I <span className="text-signalink">am now.</span>
            </h2>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="bg-surface border-2 border-ink shadow-brutal-lg p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-display font-black text-xl sm:text-2xl text-ink">
                B.Eng. Mechanical Engineering, University of Ilorin
              </h3>
              <p className="font-body text-base text-muted mt-1 tabular-nums">
                300 Level, first semester (2026/2027 session). Expected graduation: 2029.
              </p>
            </div>
            <span className="font-mono text-xs font-bold uppercase px-3 py-1.5 bg-mintblock border-2 border-ink self-start sm:self-center text-ink whitespace-nowrap">
              SIWES 2027 READY
            </span>
          </div>

          {/* 100 to 500 Level Interactive Track */}
          <div
            className="grid grid-cols-2 sm:grid-cols-5 gap-3"
            role="group"
            aria-label="Academic level progression"
          >
            {EDUCATION_LEVELS.map((item, idx) => {
              const isSelected = selectedLevel === item.level;
              const isLastOnMobile = idx === EDUCATION_LEVELS.length - 1;
              return (
                <button
                  key={item.level}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedLevel(item.level)}
                  className={`border-2 border-ink p-4 text-center flex flex-col gap-1 nb-press cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                    isLastOnMobile ? 'col-span-2 sm:col-span-1' : ''
                  } ${
                    isSelected
                      ? 'bg-yellowblock shadow-brutal-sm -translate-y-0.5'
                      : 'bg-paper hover:bg-yellowblock/40'
                  }`}
                >
                  <span className="font-display font-black text-xl text-ink tabular-nums">
                    {item.level}
                  </span>
                  <span
                    className={`font-mono text-xs font-bold uppercase ${
                      isSelected ? 'text-ink' : 'text-muted'
                    }`}
                  >
                    {item.tag}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Level Detail Strip */}
          <div
            key={activeLevel.level}
            className="nb-card-snap bg-paper border-2 border-ink p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
          >
            <div>
              <h4 className="font-display font-bold text-sm sm:text-base text-ink">
                {activeLevel.heading}
              </h4>
              <p className="font-body text-sm text-muted mt-1 leading-relaxed">
                {activeLevel.summary}
              </p>
            </div>
            <span className="font-mono text-xs font-bold uppercase text-signalink whitespace-nowrap shrink-0">
              Level {activeLevel.level}
            </span>
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
