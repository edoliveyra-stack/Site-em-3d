import { useState, type ImgHTMLAttributes } from 'react';
import { Car } from 'lucide-react';

interface ResilientImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  ...props
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#141418] via-[#1c1c22] to-[#09090b] text-zinc-400 border border-white/10 p-6 text-center ${className}`}
      >
        <Car className="w-8 h-8 text-[#b81d24]" aria-hidden="true" />
        <p className="text-sm font-medium text-zinc-200">{fallbackTitle || alt}</p>
        <span className="text-xs text-zinc-500">Imagem indisponível no momento</span>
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
      {...props}
    />
  );
}
