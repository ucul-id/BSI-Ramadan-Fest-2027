import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import type { LightboxState } from '../types/deck';

interface LightboxProps {
  lightbox: LightboxState;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ lightbox, onClose }) => {
  useEffect(() => {
    if (!lightbox.isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightbox.isOpen, onClose]);

  if (!lightbox.isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#001D1C]/92 p-4 backdrop-blur-sm sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={lightbox.title}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] max-w-5xl flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-12 right-0 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/25 cursor-pointer"
          aria-label="Tutup pratinjau"
        >
          <X className="h-4 w-4" />
          Tutup
        </button>

        <img
          src={lightbox.src}
          alt={lightbox.title}
          referrerPolicy="no-referrer"
          className="max-h-[78vh] w-auto rounded-2xl bg-[#002F2D] object-contain shadow-2xl"
        />

        <div className="max-w-2xl text-center">
          <p className="text-base font-bold text-white">{lightbox.title}</p>
          {lightbox.caption && (
            <p className="mt-1 text-sm text-white/80">{lightbox.caption}</p>
          )}
        </div>
      </div>
    </div>
  );
};
