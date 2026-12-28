import React, { useState } from 'react';
import { ArrowRight, Plus, Trash2 } from 'lucide-react';
import { GeometricBackdrop } from '../GeometricBackdrop';
import { EditableText } from '../EditableText';
import { ImageSlot } from '../ImageSlot';
import type { DeckData, SlideId } from '../../types/deck';

interface HeroSectionProps {
  data: DeckData['hero'];
  editMode: boolean;
  parallaxY: number;
  onUpdate: (next: DeckData['hero']) => void;
  onPreview: (src: string, title: string, caption?: string) => void;
  onNavigate: (id: SlideId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  data,
  editMode,
  parallaxY,
  onUpdate,
  onPreview,
  onNavigate,
}) => {
  const [activePromoIdx, setActivePromoIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const updateHighlight = (idx: number, val: string) => {
    const next = [...data.highlights];
    next[idx] = val;
    onUpdate({ ...data, highlights: next });
  };

  const addHighlight = () => {
    onUpdate({ ...data, highlights: [...data.highlights, 'Highlight Baru'] });
  };

  const removeHighlight = (idx: number) => {
    onUpdate({ ...data, highlights: data.highlights.filter((_, i) => i !== idx) });
  };

  const updatePromo = (idx: number, patch: { title?: string; detail?: string }) => {
    const next = data.promos.map((p, i) => (i === idx ? { ...p, ...patch } : p));
    onUpdate({ ...data, promos: next });
  };

  const handlePosterMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 10 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const activePromo = data.promos[activePromoIdx] ?? data.promos[0];

  return (
    <section id="hero" className="bsi-hero-surface relative overflow-hidden text-[#142B2A]">
      <GeometricBackdrop variant="light" parallaxY={parallaxY * 0.12} />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial proposition */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <EditableText
              value={data.eyebrow}
              onChange={(eyebrow) => onUpdate({ ...data, eyebrow })}
              editMode={editMode}
              as="p"
              className="text-sm font-bold tracking-wide text-[#006B66]"
            />

            <h1 className="mt-3 text-[clamp(2.4rem,4.6vw,3.9rem)] font-extrabold leading-[1.08] tracking-tight text-[#004542]">
              <EditableText
                value={data.title}
                onChange={(title) => onUpdate({ ...data, title })}
                editMode={editMode}
                as="span"
                className="block"
              />
              <span className="mt-2 inline-block rounded-2xl bg-gradient-to-br from-[#00A39D] to-[#006B66] px-4 py-1.5 text-white shadow-[0_10px_26px_rgba(0,163,157,0.24)]">
                <EditableText
                  value={data.subtitle}
                  onChange={(subtitle) => onUpdate({ ...data, subtitle })}
                  editMode={editMode}
                  dark
                  as="span"
                />
              </span>
            </h1>

            <div className="mt-5 max-w-2xl">
              <EditableText
                value={data.tagline}
                onChange={(tagline) => onUpdate({ ...data, tagline })}
                editMode={editMode}
                multiline
                as="p"
                className="text-[17px] font-normal leading-relaxed text-[#526B69] sm:text-lg"
              />
            </div>

            {/* 3 Highlight Cards matching reference style */}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {data.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="bsi-card flex items-center justify-between gap-2 bg-white/95 px-4 py-3.5 transition-transform duration-300 hover:-translate-y-1 hover:border-[#00A39D]"
                >
                  <EditableText
                    value={item}
                    onChange={(val) => updateHighlight(idx, val)}
                    editMode={editMode}
                    as="p"
                    className="text-[15px] font-bold leading-snug text-[#004542]"
                  />
                  {editMode && data.highlights.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeHighlight(idx)}
                      className="shrink-0 text-[#526B69] hover:text-[#D9383A] cursor-pointer"
                      aria-label="Hapus highlight"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
              {editMode && (
                <button
                  type="button"
                  onClick={addHighlight}
                  className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-dashed border-[#00A39D]/50 bg-white/70 px-4 py-3.5 text-sm font-bold text-[#006B66] hover:bg-white cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  Tambah Highlight
                </button>
              )}
            </div>

            {/* Interactive 4 Promo Key Visual Explorer */}
            {data.promos.length > 0 && (
              <div className="bsi-card mt-6 bg-white/95 p-5">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {data.promos.map((promo, idx) => {
                    const selected = idx === activePromoIdx;
                    return (
                      <button
                        key={promo.id}
                        type="button"
                        onClick={() => setActivePromoIdx(idx)}
                        className={`rounded-xl px-4 py-2.5 text-left text-sm font-bold transition-all duration-200 whitespace-nowrap truncate cursor-pointer ${
                          selected
                            ? 'bg-gradient-to-br from-[#00A39D] to-[#006B66] text-white shadow-[0_6px_16px_rgba(0,163,157,0.24)]'
                            : 'bg-[#F5F9F9] text-[#004542] hover:bg-[#00A39D]/12'
                        }`}
                      >
                        {promo.title}
                      </button>
                    );
                  })}
                </div>
                {activePromo && (
                  <div key={activePromo.id} className="animate-panel-fade mt-3.5 text-[15px] leading-relaxed text-[#526B69]">
                    {editMode ? (
                      <div className="space-y-2">
                        <EditableText
                          value={activePromo.title}
                          onChange={(title) => updatePromo(activePromoIdx, { title })}
                          editMode={editMode}
                          className="font-bold text-[#004542]"
                        />
                        <EditableText
                          value={activePromo.detail}
                          onChange={(detail) => updatePromo(activePromoIdx, { detail })}
                          editMode={editMode}
                          multiline
                        />
                      </div>
                    ) : (
                      <p>{activePromo.detail}</p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Pill CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('strategi')}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-[#00A39D] to-[#006B66] px-7 py-3.5 text-[15px] font-bold text-white shadow-[0_10px_24px_rgba(0,163,157,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(0,163,157,0.36)] whitespace-nowrap cursor-pointer"
              >
                Jelajahi Presentasi
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('routing')}
                className="inline-flex items-center gap-2 rounded-full border border-[#00A39D]/25 bg-white px-6 py-3.5 text-[15px] font-bold text-[#004542] shadow-xs transition-colors hover:border-[#00A39D] hover:bg-[#F0FAF9] whitespace-nowrap cursor-pointer"
              >
                Lihat Routing 12 Kota
              </button>
            </div>
          </div>

          {/* Right Emerald Showcase Card framing Key Visual Poster + KPIs */}
          <div className="flex flex-col justify-center lg:col-span-5" style={{ perspective: '1000px' }}>
            <div
              onMouseMove={handlePosterMove}
              onMouseLeave={resetTilt}
              className="relative mx-auto w-full max-w-[440px] overflow-hidden rounded-[28px] bg-gradient-to-br from-[#004542] to-[#006B66] p-5 text-white shadow-[0_24px_54px_rgba(0,69,66,0.18)] transition-transform duration-300 ease-out sm:p-6"
              style={{
                transform: `translate3d(0, ${Math.max(-24, Math.min(0, parallaxY * -0.04))}px, 0) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 rounded-full bg-[#F8AD3C]/25 blur-2xl"
              />

              <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white shadow-lg">
                <ImageSlot
                  src={data.keyVisualImage}
                  alt="Key Visual BSI Fest Ramadan 2027 — Buy Local Go Global"
                  title="Master Key Visual — BSI Fest Ramadan 2027"
                  caption="Buy Local Go Global · Bank Syariah Indonesia"
                  editMode={editMode}
                  onUpload={(url) => onUpdate({ ...data, keyVisualImage: url })}
                  onPreview={onPreview}
                  aspectClass="aspect-[4/5]"
                  objectFit="cover"
                  fallbackLabel="Slot Key Visual Utama (Klik Unggah Foto)"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-width KPI Target Strip */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <div className="rounded-3xl bg-gradient-to-br from-[#004542] to-[#006B66] p-6 text-white shadow-[0_14px_36px_rgba(0,69,66,0.14)] sm:p-7">
            <EditableText
              value={data.kpiCitiesValue}
              onChange={(kpiCitiesValue) => onUpdate({ ...data, kpiCitiesValue })}
              editMode={editMode}
              dark
              as="p"
              className="font-display text-3xl font-extrabold tracking-tight text-[#F8AD3C] tabular-nums sm:text-4xl"
            />
            <EditableText
              value={data.kpiCitiesLabel}
              onChange={(kpiCitiesLabel) => onUpdate({ ...data, kpiCitiesLabel })}
              editMode={editMode}
              dark
              multiline
              as="p"
              className="mt-2 text-[15px] leading-relaxed text-white/90"
            />
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-[#004542] to-[#006B66] p-6 text-white shadow-[0_14px_36px_rgba(0,69,66,0.14)] sm:p-7">
            <EditableText
              value={data.kpiNoaValue}
              onChange={(kpiNoaValue) => onUpdate({ ...data, kpiNoaValue })}
              editMode={editMode}
              dark
              as="p"
              className="font-display text-3xl font-extrabold tracking-tight text-[#F8AD3C] tabular-nums sm:text-4xl"
            />
            <EditableText
              value={data.kpiNoaLabel}
              onChange={(kpiNoaLabel) => onUpdate({ ...data, kpiNoaLabel })}
              editMode={editMode}
              dark
              multiline
              as="p"
              className="mt-2 text-[15px] leading-relaxed text-white/90"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
