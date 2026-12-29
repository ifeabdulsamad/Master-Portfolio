import { useState } from 'react';
import { Hammer, Cpu, Shield, Box } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  fallbackTone?: string;
  fallbackIcon?: 'carpenter' | 'memory' | 'shield' | 'box';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  fallbackSubtitle,
  fallbackTone = 'bg-yellowblock',
  fallbackIcon = 'box',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(!src);

  const renderIcon = () => {
    const iconProps = { className: 'w-6 h-6 text-ink', strokeWidth: 2 };
    switch (fallbackIcon) {
      case 'carpenter':
        return <Hammer {...iconProps} />;
      case 'memory':
        return <Cpu {...iconProps} />;
      case 'shield':
        return <Shield {...iconProps} />;
      default:
        return <Box {...iconProps} />;
    }
  };

  if (hasError || !src) {
    return (
      <div
        className="w-full h-full blueprint-grid bg-paper flex flex-col items-center justify-center gap-2 p-4 text-center"
        role="img"
        aria-label={alt}
      >
        <div className={`w-12 h-12 ${fallbackTone} border-2 border-ink shadow-brutal-sm flex items-center justify-center`}>
          {renderIcon()}
        </div>
        <span className="font-mono text-[11px] font-bold uppercase text-ink leading-tight max-w-[180px]">
          {fallbackTitle}
        </span>
        {fallbackSubtitle && (
          <span className="font-mono text-[10px] uppercase text-muted">{fallbackSubtitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
