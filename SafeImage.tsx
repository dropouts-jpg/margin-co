import { useState } from 'react';
import { BarChart3 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, className = '', fallbackLabel }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#14171c] via-[#0e1013] to-[#070809] text-ink-muted p-6 text-center ${className}`}
      >
        <BarChart3 className="w-7 h-7 text-ink-subtle mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium text-ink-subtle">
          {fallbackLabel || alt}
        </span>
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
