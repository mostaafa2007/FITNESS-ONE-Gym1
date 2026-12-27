import { useState } from 'react';
import { Dumbbell, Expand } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface MediaImageProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  preserveFull?: boolean;
  priority?: boolean;
  onInspect?: () => void;
  showInspectHint?: boolean;
}

export function MediaImage({
  src,
  alt,
  fallbackTitle = 'FITNESS ONE',
  className = '',
  preserveFull = false,
  priority = false,
  onInspect,
  showInspectHint = false,
}: MediaImageProps) {
  const { isRtl } = useApp();
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const inner = (
    <div className={`relative overflow-hidden bg-[#121212] ${className}`}>
      {!loaded && !failed && (
        <div className="absolute inset-0 bg-[#171717] animate-pulse" aria-hidden="true" />
      )}

      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-5 text-center bg-[#141414] border border-white/10">
          <Dumbbell className="w-7 h-7 text-[#FFC400]" />
          <p className="font-display text-lg font-bold text-white">{fallbackTitle}</p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`w-full h-full ${
            preserveFull ? 'object-contain bg-[#0c0c0c]' : 'object-cover'
          } transition-all duration-500 ease-out ${loaded ? 'opacity-100' : 'opacity-0'} ${
            onInspect ? 'group-hover:scale-[1.03]' : ''
          }`}
        />
      )}

      {onInspect && showInspectHint && !failed && (
        <span
          className={`absolute bottom-3 ${
            isRtl ? 'left-3' : 'right-3'
          } inline-flex items-center justify-center w-9 h-9 bg-[#080808]/80 text-white border border-white/15 group-hover:bg-[#FFC400] group-hover:text-[#080808] group-hover:border-[#FFC400] transition-colors`}
          aria-hidden="true"
        >
          <Expand className="w-4 h-4" />
        </span>
      )}
    </div>
  );

  if (onInspect) {
    return (
      <button
        type="button"
        onClick={onInspect}
        className="group block w-full h-full text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400]"
        aria-label={alt}
      >
        {inner}
      </button>
    );
  }

  return inner;
}
