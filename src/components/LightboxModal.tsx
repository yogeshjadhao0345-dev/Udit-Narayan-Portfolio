import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ArchivalPhoto } from '../data/uditData';

interface LightboxModalProps {
  photo: ArchivalPhoto | null;
  onClose: () => void;
}

export function LightboxModal({ photo, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!photo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Archival Photograph Viewer"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0B10]/90 p-4 backdrop-blur-xs sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-burgundy-deep shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
          <p className="truncate font-mono text-xs text-ivory/80">{photo.credit}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photograph viewer"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-ivory/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center bg-[#180A0E] p-4 sm:p-6">
          <img
            src={photo.src}
            alt={photo.alt}
            referrerPolicy="no-referrer"
            className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain"
          />
        </div>

        <div className="border-t border-white/10 px-5 py-4">
          <p className="text-sm leading-relaxed text-ivory/95">{photo.caption}</p>
        </div>
      </div>
    </div>
  );
}
