import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'top', label: 'Home', href: '#top' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'capabilities', label: 'Stack', href: '#capabilities' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface HeaderProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-30 bg-surface border-b-2 border-ink">
      <div className="max-w-[76.25rem] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        <a
          href="#top"
          onClick={() => handleLinkClick('top')}
          className="flex flex-col shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <span className="font-display font-extrabold text-base sm:text-lg leading-none tracking-tight text-ink whitespace-nowrap">
            {PROFILE.name}
          </span>
          <span className="font-mono text-[11px] sm:text-xs text-muted uppercase mt-1 whitespace-nowrap">
            {PROFILE.subtitle}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleLinkClick(item.id)}
                className={`font-mono text-xs uppercase px-3 py-1.5 border-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  isActive
                    ? 'bg-ink text-surface border-ink'
                    : 'bg-surface text-ink border-transparent hover:border-ink'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#contact"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center justify-center gap-2 bg-signal text-ink font-mono text-xs font-bold uppercase px-4 py-2.5 border-2 border-ink shadow-brutal-sm hover:bg-yellowblock nb-press whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span>Get in Touch</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 bg-surface border-2 border-ink shadow-brutal-sm hover:bg-yellowblock nb-press focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-ink" strokeWidth={2.25} />
            ) : (
              <Menu className="w-5 h-5 text-ink" strokeWidth={2.25} />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t-2 border-ink bg-paper px-4 sm:px-6 py-4"
        >
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleLinkClick(item.id)}
                  className={`font-mono text-xs font-bold uppercase px-4 py-3 border-2 border-ink transition-colors ${
                    isActive
                      ? 'bg-ink text-surface shadow-brutal-sm'
                      : 'bg-surface text-ink hover:bg-yellowblock'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => handleLinkClick('contact')}
              className="sm:hidden mt-1 inline-flex items-center justify-center bg-signal text-ink font-mono text-xs font-bold uppercase px-4 py-3 border-2 border-ink shadow-brutal-sm hover:bg-yellowblock transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
