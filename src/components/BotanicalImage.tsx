import { useState } from 'react';

interface BotanicalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function BotanicalImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: BotanicalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-surface-container via-light-surface-container-low to-light-primary-container/40 text-light-primary p-6 text-center ${className}`}
      >
        <span
          className="material-symbols-outlined text-[40px] opacity-80"
          aria-hidden="true"
        >
          spa
        </span>
        {fallbackTitle && (
          <span className="font-headline text-title-lg text-light-on-surface">
            {fallbackTitle}
          </span>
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
