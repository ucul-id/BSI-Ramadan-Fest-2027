import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DEFAULT_DECK_DATA, SLIDE_LIST } from './data/defaultDeck';
import {
  clearDeckData,
  exportDeckAsJson,
  loadDeckData,
  parseImportedDeckJson,
  saveDeckData,
} from './lib/storage';
import { useRevealSections, useScrollProgress } from './hooks/useParallax';
import type { DeckData, LightboxState, SlideId } from './types/deck';
import { Navbar } from './components/Navbar';
import { FloatingNav } from './components/FloatingNav';
import { Lightbox } from './components/Lightbox';
import { HeroSection } from './components/sections/HeroSection';
import { StrategySection } from './components/sections/StrategySection';
import { BenchmarkSection } from './components/sections/BenchmarkSection';
import { BusinessSection } from './components/sections/BusinessSection';
import { PillarsSection } from './components/sections/PillarsSection';
import { TalentSection } from './components/sections/TalentSection';
import { RundownSection } from './components/sections/RundownSection';
import { RoutingSection } from './components/sections/RoutingSection';
import { GallerySection } from './components/sections/GallerySection';
import { MerchandiseSection } from './components/sections/MerchandiseSection';
import { MasterTimelineSection } from './components/sections/MasterTimelineSection';
import { TimelineSection } from './components/sections/TimelineSection';

export default function App() {
  const [deck, setDeck] = useState<DeckData>(DEFAULT_DECK_DATA);
  const [isLoaded, setIsLoaded] = useState(false);
  const [mode, setMode] = useState<'scroll' | 'presentation'>('scroll');
  const [activeSlide, setActiveSlide] = useState<SlideId>('hero');
  const [editMode, setEditMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [lastSavedText, setLastSavedText] = useState('tersimpan lokal');
  const [lightbox, setLightbox] = useState<LightboxState>({
    isOpen: false,
    src: '',
    title: '',
  });

  const toastTimerRef = useRef<number | null>(null);
  const saveTimerRef = useRef<number | null>(null);

  const { scrollY, progress: scrollProgress } = useScrollProgress();
  useRevealSections(mode === 'scroll' && isLoaded);

  const activeIndex = useMemo(() => {
    const idx = SLIDE_LIST.findIndex((s) => s.id === activeSlide);
    return idx >= 0 ? idx : 0;
  }, [activeSlide]);

  const displayProgress = useMemo(() => {
    if (mode === 'presentation') {
      return (activeIndex + 1) / SLIDE_LIST.length;
    }
    return scrollProgress;
  }, [mode, activeIndex, scrollProgress]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3000);
  }, []);

  useEffect(() => {
    let active = true;
    loadDeckData().then((loaded) => {
      if (!active) return;
      setDeck(loaded);
      setIsLoaded(true);
    });
    return () => {
      active = false;
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (saveTimerRef.current) {
        window.clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  const updateDeck = useCallback((updater: (prev: DeckData) => DeckData) => {
    setDeck((prev) => {
      const next = updater(prev);
      setLastSavedText('menyimpan...');
      if (saveTimerRef.current) {
        window.clearTimeout(saveTimerRef.current);
      }
      saveTimerRef.current = window.setTimeout(() => {
        saveDeckData(next).then(() => {
          const now = new Date();
          const hh = String(now.getHours()).padStart(2, '0');
          const mm = String(now.getMinutes()).padStart(2, '0');
          setLastSavedText(`tersimpan ${hh}:${mm}`);
        });
      }, 300);
      return next;
    });
  }, []);

  useEffect(() => {
    if (mode !== 'scroll' || !isLoaded) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const sectionIds = SLIDE_LIST.map((s) => s.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSlide(visible[0].target.id as SlideId);
        }
      },
      { threshold: [0.02, 0.08, 0.2, 0.4], rootMargin: '-76px 0px -30% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [mode, isLoaded]);

  const navigateTo = useCallback(
    (id: SlideId) => {
      setActiveSlide(id);
      if (mode === 'scroll') {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 74;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [mode]
  );

  const handlePrev = useCallback(() => {
    if (activeIndex > 0) {
      navigateTo(SLIDE_LIST[activeIndex - 1].id);
    }
  }, [activeIndex, navigateTo]);

  const handleNext = useCallback(() => {
    if (activeIndex < SLIDE_LIST.length - 1) {
      navigateTo(SLIDE_LIST[activeIndex + 1].id);
    }
  }, [activeIndex, navigateTo]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightbox.isOpen || resetConfirmOpen) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || target?.isContentEditable) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, lightbox.isOpen, resetConfirmOpen]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      showToast('Layar penuh tidak didukung pada mode pratinjau ini.');
    }
  }, [showToast]);

  const handleModeChange = useCallback(
    (nextMode: 'scroll' | 'presentation') => {
      setMode(nextMode);
      if (nextMode === 'presentation') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (activeSlide !== 'hero') {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(activeSlide);
          if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY - 74;
            window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
          }
        });
      }
    },
    [activeSlide]
  );

  const handleExport = useCallback(() => {
    exportDeckAsJson(deck);
    showToast('Data presentasi berhasil diekspor ke file JSON.');
  }, [deck, showToast]);

  const handleImportFile = useCallback(
    async (file: File) => {
      try {
        const imported = await parseImportedDeckJson(file);
        setDeck(imported);
        await saveDeckData(imported);
        setLastSavedText('diimpor & tersimpan');
        showToast('Data presentasi & foto berhasil diimpor.');
      } catch (err) {
        showToast(err instanceof Error ? err.message : 'Gagal mengimpor file JSON.');
      }
    },
    [showToast]
  );

  const handleConfirmReset = useCallback(async () => {
    await clearDeckData();
    setDeck(DEFAULT_DECK_DATA);
    setResetConfirmOpen(false);
    setLastSavedText('default');
    showToast('Konten dan foto dikembalikan ke pengaturan awal.');
  }, [showToast]);

  const openLightbox = useCallback((src: string, title: string, caption?: string) => {
    if (!src) return;
    setLightbox({ isOpen: true, src, title, caption });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const renderSection = (id: SlideId) => {
    switch (id) {
      case 'hero':
        return (
          <HeroSection
            data={deck.hero}
            editMode={editMode}
            parallaxY={mode === 'scroll' ? scrollY : 0}
            onUpdate={(hero) => updateDeck((d) => ({ ...d, hero }))}
            onPreview={openLightbox}
            onNavigate={navigateTo}
          />
        );
      case 'strategi':
        return (
          <StrategySection
            data={deck.strategy}
            editMode={editMode}
            parallaxY={mode === 'scroll' ? scrollY : 0}
            onUpdate={(strategy) => updateDeck((d) => ({ ...d, strategy }))}
          />
        );
      case 'capaian':
        return (
          <BenchmarkSection
            data={deck.benchmark}
            editMode={editMode}
            parallaxY={mode === 'scroll' ? scrollY : 0}
            onUpdate={(benchmark) => updateDeck((d) => ({ ...d, benchmark }))}
          />
        );
      case 'bisnis':
        return (
          <BusinessSection
            data={deck.business}
            editMode={editMode}
            onUpdate={(business) => updateDeck((d) => ({ ...d, business }))}
          />
        );
      case 'pilar':
        return (
          <PillarsSection
            data={deck.eventPillars}
            editMode={editMode}
            onUpdate={(eventPillars) => updateDeck((d) => ({ ...d, eventPillars }))}
          />
        );
      case 'talent':
        return (
          <TalentSection
            data={deck.talents}
            editMode={editMode}
            onUpdate={(talents) => updateDeck((d) => ({ ...d, talents }))}
            onPreview={openLightbox}
          />
        );
      case 'rundown':
        return (
          <RundownSection
            data={deck.rundown}
            editMode={editMode}
            parallaxY={mode === 'scroll' ? scrollY : 0}
            onUpdate={(rundown) => updateDeck((d) => ({ ...d, rundown }))}
          />
        );
      case 'routing':
        return (
          <RoutingSection
            data={deck.routing}
            editMode={editMode}
            onUpdate={(routing) => updateDeck((d) => ({ ...d, routing }))}
            onPreview={openLightbox}
          />
        );
      case 'galeri':
        return (
          <GallerySection
            data={deck.gallery}
            editMode={editMode}
            onUpdate={(gallery) => updateDeck((d) => ({ ...d, gallery }))}
            onPreview={openLightbox}
          />
        );
      case 'merchandise':
        return (
          <MerchandiseSection
            data={deck.gallery}
            editMode={editMode}
            onUpdate={(gallery) => updateDeck((d) => ({ ...d, gallery }))}
            onPreview={openLightbox}
          />
        );
      case 'master-timeline':
        return (
          <MasterTimelineSection
            data={deck.masterTimeline}
            editMode={editMode}
            onUpdate={(masterTimeline) => updateDeck((d) => ({ ...d, masterTimeline }))}
          />
        );
      case 'timeline':
        return (
          <TimelineSection
            data={deck.timeline}
            organizer={deck.meta.organizer}
            editMode={editMode}
            parallaxY={mode === 'scroll' ? scrollY : 0}
            onUpdate={(timeline) => updateDeck((d) => ({ ...d, timeline }))}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F9F9] text-[#142B2A]">
      <Navbar
        brandTitle={deck.meta.brandTitle}
        progress={displayProgress}
        editMode={editMode}
        onToggleEditMode={() => setEditMode((prev) => !prev)}
        activeSlide={activeSlide}
        onNavigate={navigateTo}
        onExport={handleExport}
        onImportFile={handleImportFile}
        onReset={() => setResetConfirmOpen(true)}
        lastSavedText={lastSavedText}
      />

      <main>
        {mode === 'scroll' ? (
          <div>
            {SLIDE_LIST.map((slide) => (
              <div key={slide.id}>{renderSection(slide.id)}</div>
            ))}
          </div>
        ) : (
          <div key={activeSlide} className="presentation-mode animate-slide-enter min-h-[calc(100vh-4rem)] pb-28">
            {renderSection(activeSlide)}
          </div>
        )}
      </main>

      <FloatingNav
        mode={mode}
        onModeChange={handleModeChange}
        activeIndex={activeIndex}
        onSelectSlide={navigateTo}
        onPrev={handlePrev}
        onNext={handleNext}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />

      <Lightbox lightbox={lightbox} onClose={closeLightbox} />

      {resetConfirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#001D1C]/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
          onClick={() => setResetConfirmOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#00A39D]/20 bg-white p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="reset-modal-title" className="text-xl font-extrabold text-[#004542]">
              Kembalikan ke Data Default?
            </h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#526B69]">
              Seluruh perubahan teks dan foto yang telah diunggah di browser ini akan diganti dengan data bawaan resmi BSI Fest Ramadan 2027.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                className="rounded-full border border-[#004542]/20 px-5 py-2.5 text-sm font-semibold text-[#004542] hover:bg-[#F5F9F9] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="rounded-full bg-[#D9383A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#b82d2f] cursor-pointer"
              >
                Ya, Reset Default
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 top-24 z-50 max-w-sm rounded-xl border border-white/15 bg-[#004542] px-5 py-3 text-sm font-semibold text-white shadow-xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
