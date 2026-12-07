import { useState } from 'react';
import { Layers } from 'lucide-react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export function OptimizedImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackTitle = 'Prime Woodworks',
}: OptimizedImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE6D8] via-[#E5D7C3] to-[#D6C2A8] text-[#2A1C15] p-6 text-center"
      >
        <Layers className="w-8 h-8 text-[#B88A44] mb-2" aria-hidden="true" />
        <span className="font-display text-xl font-semibold tracking-tight">{fallbackTitle}</span>
        <span className="text-xs text-[#5C4438] mt-1 max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
