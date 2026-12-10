import React, { useState } from 'react';
import { Mountain } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  width = 800,
  height = 600,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-slate-900 text-slate-400 overflow-hidden ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(225,29,72,0.25), transparent 55%), radial-gradient(circle at 80% 80%, rgba(245,158,11,0.2), transparent 55%)',
          }}
        />
        <Mountain className="w-8 h-8 text-slate-500 mb-2 relative z-10" aria-hidden="true" />
        <span aria-hidden="true" className="text-[11px] uppercase tracking-[0.2em] font-semibold text-slate-400 relative z-10 px-4 text-center">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-900 ${className}`}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
};
