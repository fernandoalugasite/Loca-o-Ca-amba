import { useState } from 'react';
import { Truck } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

/**
 * Componente de imagem resiliente conforme política anti-imagem-quebrada.
 * Exibe um fallback estilizado caso o arquivo não possa ser carregado.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  priority = false,
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 text-slate-300 p-6 text-center ${className}`}
      >
        <Truck className="w-10 h-10 text-amber-500 mb-3" aria-hidden="true" />
        <span className="font-display text-sm font-semibold text-white">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
