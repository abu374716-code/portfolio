import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface MediaSlotProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
}

export function MediaSlot({
  src,
  alt,
  fallbackLabel,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = 'object-cover',
}: MediaSlotProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-slate-800/90 bg-[#0D1729] ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className={`h-full w-full ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0F1C33] to-[#08101D] p-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#E5C158]">
            <ImageIcon className="h-5 w-5" />
          </div>
          <p className="text-sm font-semibold tracking-wide text-[#E5C158]">
            {fallbackLabel}
          </p>
          <p className="max-w-xs text-xs text-slate-400">{alt}</p>
        </div>
      )}
    </div>
  );
}
