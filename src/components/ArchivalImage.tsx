import { useState } from 'react';
import { Maximize2, Music } from 'lucide-react';
import type { ArchivalPhoto } from '../data/uditData';

interface ArchivalImageProps {
  photo: ArchivalPhoto;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  priority?: boolean;
  onExpand?: (photo: ArchivalPhoto) => void;
  showOverlayCaption?: boolean;
}

export function ArchivalImage({
  photo,
  className = '',
  imgClassName = '',
  aspectClassName = '',
  priority = false,
  onExpand,
  showOverlayCaption = false,
}: ArchivalImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border border-hairline bg-paper ${aspectClassName} ${className}`}
    >
      {failed ? (
        <div className="flex h-full min-h-[240px] w-full flex-col items-center justify-center bg-gradient-to-br from-paper via-[#EAE0D4] to-[#E1D3C4] p-6 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white/90 text-burgundy">
            <Music className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="font-display text-lg font-semibold text-ink">{photo.credit}</p>
          <p className="mt-1 max-w-xs text-xs leading-relaxed text-ink-muted">{photo.caption}</p>
        </div>
      ) : (
        <img
          src={photo.src}
          alt={photo.alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setFailed(true)}
          className={`block h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] ${
            photo.objectPosition ?? 'object-center'
          } ${imgClassName}`}
        />
      )}

      {showOverlayCaption && !failed && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#241217]/90 via-[#241217]/50 to-transparent px-5 pt-16 pb-5 text-white">
          <p className="text-xs tracking-wide text-ivory/80">{photo.credit}</p>
          <p className="mt-1 text-sm leading-snug text-white">{photo.caption}</p>
        </div>
      )}

      {onExpand && !failed && (
        <button
          type="button"
          onClick={() => onExpand(photo)}
          aria-label={`Inspect photograph: ${photo.credit}`}
          className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#241217]/75 text-white opacity-90 backdrop-blur-xs transition-all duration-150 hover:bg-burgundy hover:opacity-100 focus-visible:opacity-100"
        >
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
