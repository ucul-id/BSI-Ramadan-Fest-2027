import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
  Layers,
  ScrollText,
  List,
} from 'lucide-react';
import { SLIDE_LIST } from '../data/defaultDeck';
import type { SlideId } from '../types/deck';

interface FloatingNavProps {
  mode: 'scroll' | 'presentation';
  onModeChange: (mode: 'scroll' | 'presentation') => void;
  activeIndex: number;
  onSelectSlide: (id: SlideId) => void;
  onPrev: () => void;
  onNext: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const FloatingNav: React.FC<FloatingNavProps> = ({
  mode,
  onModeChange,
  activeIndex,
  onSelectSlide,
  onPrev,
  onNext,
  isFullscreen,
  onToggleFullscreen,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const current = SLIDE_LIST[activeIndex] ?? SLIDE_LIST[0];

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <div ref={containerRef} className="fixed bottom-3 left-1/2 z-40 -translate-x-1/2 px-3 sm:bottom-5">
      {/* Slide jump popover */}
      {menuOpen && (
        <div className="mb-2.5 w-72 rounded-2xl border border-[#00A39D]/20 bg-white/95 p-2.5 shadow-[0_24px_54px_rgba(0,69,66,0.18)] backdrop-blur-md">
          <div className="px-3 py-2 text-sm font-bold text-[#004542]">
            Pilih Slide ({activeIndex + 1} / {SLIDE_LIST.length})
          </div>
          <div className="max-h-72 overflow-y-auto space-y-0.5">
            {SLIDE_LIST.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  onSelectSlide(slide.id);
                  setMenuOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors cursor-pointer ${
                  idx === activeIndex
                    ? 'bg-[#004542] text-white font-bold'
                    : 'text-[#142B2A] font-medium hover:bg-[#00A39D]/12'
                }`}
              >
                <span className="font-display font-bold tabular-nums opacity-75">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="truncate">{slide.title}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Floating pill controls bar */}
      <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-[#004542]/92 px-3 py-2 text-white shadow-[0_12px_32px_rgba(0,0,0,0.24)] backdrop-blur-md">
        {/* Dual Mode Switch */}
        <div className="flex items-center rounded-full bg-white/12 p-1">
          <button
            type="button"
            onClick={() => onModeChange('scroll')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'scroll'
                ? 'bg-[#00A39D] text-white shadow-xs'
                : 'text-white/80 hover:text-white'
            }`}
            title="Mode Scroll Parallax"
          >
            <ScrollText className="h-4 w-4" />
            <span className="hidden sm:inline">Scroll</span>
          </button>
          <button
            type="button"
            onClick={() => onModeChange('presentation')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'presentation'
                ? 'bg-[#F8AD3C] text-[#004542] font-bold shadow-xs'
                : 'text-white/80 hover:text-white'
            }`}
            title="Mode Presentasi Slide"
          >
            <Layers className="h-4 w-4" />
            <span className="hidden sm:inline">Slide</span>
          </button>
        </div>

        <span className="mx-1 h-5 w-px bg-white/18" aria-hidden="true" />

        {/* Prev / Indicator / Next */}
        <button
          type="button"
          onClick={onPrev}
          disabled={activeIndex === 0}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-[#F8AD3C] hover:text-[#004542] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
          aria-label="Slide sebelumnya"
          title="Slide sebelumnya (←)"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold text-white transition-colors hover:bg-white/14 whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="Daftar slide"
        >
          <List className="h-4 w-4 text-[#F8AD3C]" />
          <span className="font-display tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} / {String(SLIDE_LIST.length).padStart(2, '0')}
          </span>
          <span className="hidden md:inline max-w-[140px] truncate font-semibold text-white/85">
            {current.label}
          </span>
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={activeIndex === SLIDE_LIST.length - 1}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-[#F8AD3C] hover:text-[#004542] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
          aria-label="Slide berikutnya"
          title="Slide berikutnya (→)"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <span className="mx-1 h-5 w-px bg-white/18" aria-hidden="true" />

        {/* Fullscreen toggle */}
        <button
          type="button"
          onClick={onToggleFullscreen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-[#F8AD3C] hover:text-[#004542] cursor-pointer"
          aria-label={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
          title={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
        >
          {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
};
