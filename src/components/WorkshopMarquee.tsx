const MARQUEE_ITEMS = [
  'SOLIDWORKS',
  'AUTOCAD 2D/3D',
  '200+ PARTS',
  'PYTHON',
  'ESP32-CAM',
  'APPLIED AI',
  'SIWES 2027',
];

export function WorkshopMarquee() {
  const repeatedTrack = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="nb-marquee-wrap bg-ink text-surface border-b-2 border-ink overflow-hidden select-none"
      aria-label="Core engineering disciplines"
    >
      <div className="nb-marquee-track py-3">
        {[0, 1].map((copyIndex) => (
          <div
            key={copyIndex}
            className="flex items-center shrink-0"
            aria-hidden={copyIndex === 1}
          >
            {repeatedTrack.map((label, idx) => (
              <span
                key={`${copyIndex}-${idx}-${label}`}
                className="inline-flex items-center font-mono text-xs font-bold uppercase tracking-wider whitespace-nowrap"
              >
                <span className="px-4">{label}</span>
                <span className="text-yellowblock" aria-hidden="true">
                  ·
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
