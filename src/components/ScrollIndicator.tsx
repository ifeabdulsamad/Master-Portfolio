import { useEffect, useState } from 'react';
import { ChevronsDown } from 'lucide-react';

interface ScrollIndicatorProps {
  hidden?: boolean;
  onNavigate?: () => void;
}

export function ScrollIndicator({ hidden = false, onNavigate }: ScrollIndicatorProps) {
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setAtTop(window.scrollY < 100);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isVisible = atTop && !hidden;

  const handleClick = () => {
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    onNavigate?.();
  };

  return (
    <div
      className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-20 transition-all duration-200 ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-2 pointer-events-none'
      }`}
    >
      <button
        type="button"
        onClick={handleClick}
        tabIndex={isVisible ? 0 : -1}
        aria-label="Scroll down to projects"
        className="nb-scroll-arrow p-1 text-ink hover:text-signalink transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <ChevronsDown className="w-7 h-7" strokeWidth={2.5} aria-hidden="true" />
      </button>
    </div>
  );
}
