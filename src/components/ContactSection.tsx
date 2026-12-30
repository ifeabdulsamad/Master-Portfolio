import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [message, setMessage] = useState('');
  const [draftReady, setDraftReady] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleComposeMailto = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `SIWES 2027 / Collaboration Inquiry${senderOrg ? ` — ${senderOrg}` : ''}`
    );
    const bodyLines = [
      senderName ? `From: ${senderName}${senderOrg ? ` (${senderOrg})` : ''}` : '',
      '',
      message.trim() ||
        'Hello Ifeoluwa, I saw your portfolio and would like to connect regarding a placement or collaboration.',
    ];
    const body = encodeURIComponent(bodyLines.join('\n').trim());
    setDraftReady(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section
        id="contact"
        className="scroll-mt-20 py-16 bg-signal border-b-2 border-ink"
      >
        <Reveal>
          <div className="max-w-[76.25rem] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-bold uppercase px-2.5 py-1 bg-surface border-2 border-ink inline-block mb-3 text-ink">
                06 / SIWES 2027 &amp; COLLABORATION
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl leading-tight text-ink text-balance">
                Seeking a 3-Month SIWES Placement (June/July 2027).
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center justify-center bg-yellowblock text-ink font-display font-black text-sm sm:text-base px-6 py-4 border-2 border-ink shadow-brutal-lg hover:bg-surface nb-press whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {PROFILE.email} →
              </a>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-surface text-ink font-mono text-xs font-bold uppercase px-4 py-4 border-2 border-ink shadow-brutal hover:bg-mintblock nb-press whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDraftReady(false);
                    setInquiryOpen(true);
                  }}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-ink text-surface font-mono text-xs font-bold uppercase px-4 py-4 border-2 border-ink shadow-brutal hover:bg-yellowblock hover:text-ink nb-press whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <Mail className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
                  <span>Write Note</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {inquiryOpen && (
        <div
          className="nb-overlay-in fixed inset-0 z-50 bg-ink/70 p-4 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
          onClick={() => setInquiryOpen(false)}
        >
          <div
            className="nb-modal-snap w-full max-w-lg bg-surface border-2 border-ink shadow-brutal-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-yellowblock border-b-2 border-ink px-5 py-3.5 flex items-center justify-between gap-4">
              <span className="font-mono text-xs font-bold uppercase text-ink">
                New Email Draft
              </span>
              <button
                type="button"
                onClick={() => setInquiryOpen(false)}
                aria-label="Close inquiry dialog"
                className="w-8 h-8 bg-surface border-2 border-ink flex items-center justify-center hover:bg-signal transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 text-ink" strokeWidth={2.5} />
              </button>
            </div>

            <form onSubmit={handleComposeMailto} className="p-6 flex flex-col gap-4">
              <h3
                id="inquiry-modal-title"
                className="font-display font-black text-2xl text-ink"
              >
                Reach out about SIWES 2027
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs font-bold uppercase text-ink">
                    Your Name
                  </span>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Jane Doe"
                    className="bg-paper border-2 border-ink px-3 py-2.5 font-body text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:bg-surface"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs font-bold uppercase text-ink">
                    Organization
                  </span>
                  <input
                    type="text"
                    value={senderOrg}
                    onChange={(e) => setSenderOrg(e.target.value)}
                    placeholder="Company or team"
                    className="bg-paper border-2 border-ink px-3 py-2.5 font-body text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:bg-surface"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-xs font-bold uppercase text-ink">
                  Message
                </span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role, team, or project..."
                  className="bg-paper border-2 border-ink px-3 py-2.5 font-body text-sm text-ink placeholder:text-muted/70 resize-none focus:outline-none focus:bg-surface"
                />
              </label>

              {draftReady && (
                <p className="font-mono text-xs font-bold text-ink bg-mintblock border-2 border-ink px-3 py-2">
                  Opening your email client with this message addressed to {PROFILE.email}.
                </p>
              )}

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setInquiryOpen(false)}
                  className="bg-paper text-ink font-mono text-xs font-bold uppercase px-4 py-2.5 border-2 border-ink hover:bg-lilacblock transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-signal text-ink font-display font-bold text-sm px-5 py-2.5 border-2 border-ink shadow-brutal-sm hover:bg-yellowblock transition-colors cursor-pointer"
                >
                  Open Email Draft →
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
