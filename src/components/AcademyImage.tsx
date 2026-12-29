import { useState } from 'react';

interface AcademyImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function AcademyImage({ src, alt, className = '' }: AcademyImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-primary to-light-primary-container text-light-on-primary-container p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-4xl text-academy-gold" aria-hidden="true">
          anchor
        </span>
        <span className="font-headline text-sm text-light-on-primary max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
