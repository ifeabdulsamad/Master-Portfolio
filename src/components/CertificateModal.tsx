import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, X } from 'lucide-react';
import { type CertificationItem, type HeaderTone } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

const TONE_BG: Record<HeaderTone, string> = {
  yellowblock: 'bg-yellowblock',
  blueblock: 'bg-blueblock',
  mintblock: 'bg-mintblock',
  signal: 'bg-signal',
  lilacblock: 'bg-lilacblock',
  paper: 'bg-paper',
};

interface CertificateModalProps {
  certificate: CertificationItem | null;
  certificates: CertificationItem[];
  onClose: () => void;
  onSelectCertificate: (cert: CertificationItem) => void;
}

export function CertificateModal({
  certificate,
  certificates,
  onClose,
  onSelectCertificate,
}: CertificateModalProps) {
  const [showSecondary, setShowSecondary] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  const currentIndex = certificate
    ? certificates.findIndex((item) => item.id === certificate.id)
    : -1;

  useEffect(() => {
    setShowSecondary(false);
    setCopiedId(false);
  }, [certificate?.id]);

  const handlePrev = useCallback(() => {
    if (currentIndex === -1) return;
    const prevIndex = (currentIndex - 1 + certificates.length) % certificates.length;
    onSelectCertificate(certificates[prevIndex]);
  }, [certificates, currentIndex, onSelectCertificate]);

  const handleNext = useCallback(() => {
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + 1) % certificates.length;
    onSelectCertificate(certificates[nextIndex]);
  }, [certificates, currentIndex, onSelectCertificate]);

  useEffect(() => {
    if (!certificate) return;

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
  }, [certificate, handleNext, handlePrev, onClose]);

  if (!certificate) return null;

  const activeSrc =
    showSecondary && certificate.secondaryImageUrl
      ? certificate.secondaryImageUrl
      : certificate.imageUrl;
  const activeAlt =
    showSecondary && certificate.secondaryImageAlt
      ? certificate.secondaryImageAlt
      : certificate.imageAlt;

  const handleCopyId = async () => {
    if (!certificate.certificateId) return;
    try {
      await navigator.clipboard.writeText(certificate.certificateId);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = certificate.certificateId;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 2000);
    }
  };

  return (
    <div
      className="nb-overlay-in fixed inset-0 z-50 bg-ink/80 p-4 sm:p-6 flex items-center justify-center overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      onClick={onClose}
    >
      <div
        className="nb-modal-snap w-full max-w-3xl bg-surface border-2 border-ink shadow-brutal-lg overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div
          className={`${TONE_BG[certificate.tone]} border-b-2 border-ink px-5 py-3 flex items-center justify-between gap-4`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-xs font-bold uppercase text-ink truncate">
              {certificate.category} · {certificate.date}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="w-9 h-9 bg-surface border-2 border-ink shadow-brutal-sm flex items-center justify-center hover:bg-signal nb-press shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <X className="w-4 h-4 text-ink" strokeWidth={2.5} />
          </button>
        </div>

        {/* Certificate Image */}
        <div className="bg-paper border-b-2 border-ink p-3 sm:p-5 flex flex-col items-center gap-3">
          <div className="w-full bg-surface border-2 border-ink flex items-center justify-center overflow-hidden max-h-[58vh]">
            <ResilientImage
              src={activeSrc}
              alt={activeAlt}
              fallbackTitle={certificate.institution}
              fallbackSubtitle={certificate.programme}
              fallbackTone={TONE_BG[certificate.tone]}
              className="w-full h-full max-h-[56vh] object-contain"
            />
          </div>

          {certificate.secondaryImageUrl && (
            <div className="flex items-center gap-2" role="group" aria-label="Switch proof image">
              <button
                type="button"
                aria-pressed={!showSecondary}
                onClick={() => setShowSecondary(false)}
                className={`font-mono text-xs font-bold uppercase px-3 py-1.5 border-2 border-ink transition-colors cursor-pointer ${
                  !showSecondary
                    ? 'bg-ink text-surface'
                    : 'bg-surface text-ink hover:bg-yellowblock'
                }`}
              >
                Ambassador Badge
              </button>
              <button
                type="button"
                aria-pressed={showSecondary}
                onClick={() => setShowSecondary(true)}
                className={`font-mono text-xs font-bold uppercase px-3 py-1.5 border-2 border-ink transition-colors cursor-pointer ${
                  showSecondary
                    ? 'bg-ink text-surface'
                    : 'bg-surface text-ink hover:bg-yellowblock'
                }`}
              >
                {certificate.secondaryLabel ?? 'Additional Proof'}
              </button>
            </div>
          )}
        </div>

        {/* Metadata Body */}
        <div className="p-5 sm:p-6 flex flex-col gap-3">
          <span className="font-mono text-xs font-bold uppercase text-signalink">
            {certificate.institution}
          </span>
          <h3
            id="certificate-modal-title"
            className="font-display font-black text-xl sm:text-2xl leading-tight text-ink"
          >
            {certificate.programme}
          </h3>
          <p className="font-body text-sm text-muted leading-relaxed">
            {certificate.description}
          </p>

          {certificate.certificateId && (
            <div className="mt-1 bg-paper border-2 border-ink px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-ink break-all tabular-nums">
                ID: <strong>{certificate.certificateId}</strong>
              </span>
              <button
                type="button"
                onClick={handleCopyId}
                className="inline-flex items-center gap-1.5 bg-surface text-ink font-mono text-xs font-bold uppercase px-2.5 py-1 border-2 border-ink hover:bg-mintblock transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedId ? (
                  <>
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" strokeWidth={2.25} aria-hidden="true" />
                    <span>Copy ID</span>
                  </>
                )}
              </button>
            </div>
          )}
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
            {currentIndex + 1} / {certificates.length}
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
