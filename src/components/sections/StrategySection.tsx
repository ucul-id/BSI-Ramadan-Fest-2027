import React, { useState } from 'react';
import { ArrowRight, Plus, Trash2 } from 'lucide-react';
import { GeometricBackdrop } from '../GeometricBackdrop';
import { EditableText } from '../EditableText';
import { InteractiveCard } from '../InteractiveCard';
import type { DeckData } from '../../types/deck';

interface StrategySectionProps {
  data: DeckData['strategy'];
  editMode: boolean;
  parallaxY: number;
  onUpdate: (next: DeckData['strategy']) => void;
}

const ACCENT_STYLES: Record<'red' | 'teal' | 'gold', { text: string; topBorder: string; ring: string }> = {
  red: { text: 'text-[#D9383A]', topBorder: 'border-t-[#D9383A]', ring: 'ring-2 ring-[#D9383A]/35' },
  teal: { text: 'text-[#00A39D]', topBorder: 'border-t-[#00A39D]', ring: 'ring-2 ring-[#00A39D]/35' },
  gold: { text: 'text-[#9A5B00]', topBorder: 'border-t-[#F8AD3C]', ring: 'ring-2 ring-[#F8AD3C]/50' },
};

const POSITIONING_DETAILS: Record<string, string> = {
  'Sahabat Finansial': 'Solusi perbankan syariah (Emas, OTO, Griya, BYOND, Hasanah Card) yang memudahkan transaksi dan pertumbuhan UMKM.',
  'Sahabat Sosial': 'Kolaborasi Local Brand Heroes bersama BSI Maslahat untuk berbagi takjil, santunan, dan belanja bersama anak yatim.',
  'Sahabat Spiritual': 'Menghidupkan atmosfer Ramadan melalui tausiah ustadz nasional, hadroh/marawis, dan kajian gaya hidup halal.',
};

export const StrategySection: React.FC<StrategySectionProps> = ({
  data,
  editMode,
  parallaxY,
  onUpdate,
}) => {
  const [selectedPillarIdx, setSelectedPillarIdx] = useState(0);
  const [selectedPos, setSelectedPos] = useState(data.positioning[0] ?? 'Sahabat Finansial');

  const updatePillar = (idx: number, patch: Partial<DeckData['strategy']['pillars'][number]>) => {
    const next = data.pillars.map((p, i) => (i === idx ? { ...p, ...patch } : p));
    onUpdate({ ...data, pillars: next });
  };

  const updateChain = (idx: number, patch: Partial<DeckData['strategy']['chain'][number]>) => {
    const next = data.chain.map((c, i) => (i === idx ? { ...c, ...patch } : c));
    onUpdate({ ...data, chain: next });
  };

  const updateCollab = (
    idx: number,
    patch: Partial<DeckData['strategy']['collaborations'][number]>
  ) => {
    const next = data.collaborations.map((c, i) => (i === idx ? { ...c, ...patch } : c));
    onUpdate({ ...data, collaborations: next });
  };

  const addCollab = () => {
    onUpdate({
      ...data,
      collaborations: [
        ...data.collaborations,
        {
          id: `col-${Date.now()}`,
          tier: 'Partner Baru',
          brands: 'Nama Brand',
          note: 'Deskripsi kolaborasi brand.',
        },
      ],
    });
  };

  const removeCollab = (idx: number) => {
    onUpdate({
      ...data,
      collaborations: data.collaborations.filter((_, i) => i !== idx),
    });
  };

  return (
    <section id="strategi" className="reveal-section relative overflow-x-clip bg-[#F5F9F9] py-16 lg:py-20">
      <GeometricBackdrop variant="light" parallaxY={(parallaxY - 600) * 0.06} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Unified Top Header + Big Idea Core Narrative */}
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-bold tracking-wide text-[#006B66]">
              01. Strategi & Konsep Besar
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#004542] sm:text-4xl lg:text-[2.6rem]">
              <EditableText
                value={data.heading}
                onChange={(heading) => onUpdate({ ...data, heading })}
                editMode={editMode}
                as="span"
              />
            </h2>
            <EditableText
              value={data.subheading}
              onChange={(subheading) => onUpdate({ ...data, subheading })}
              editMode={editMode}
              multiline
              as="p"
              className="mt-3 text-base leading-relaxed text-[#526B69] sm:text-[17px]"
            />
          </div>

          <div className="bsi-card bg-white p-6 lg:col-span-6">
            <p className="text-sm font-bold tracking-wide text-[#9A5B00]">
              Tujuan Utama Kampanye
            </p>
            <EditableText
              value={data.bigIdeaNarrative}
              onChange={(bigIdeaNarrative) => onUpdate({ ...data, bigIdeaNarrative })}
              editMode={editMode}
              multiline
              as="p"
              className="mt-2 text-[15px] font-semibold leading-relaxed text-[#004542] sm:text-base"
            />
          </div>
        </div>

        {/* 3 Interactive Strategy Pillars */}
        <div className="mt-7 grid gap-6 lg:grid-cols-3">
          {data.pillars.map((pillar, idx) => {
            const accent = ACCENT_STYLES[pillar.accent] ?? ACCENT_STYLES.teal;
            const isSelected = selectedPillarIdx === idx;
            return (
              <InteractiveCard
                key={pillar.id}
                onClick={() => setSelectedPillarIdx(idx)}
                className={`bsi-card flex cursor-pointer flex-col justify-between border-t-[5px] ${accent.topBorder} bg-white p-6 sm:p-7 ${
                  isSelected ? accent.ring : ''
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 text-sm font-bold text-[#526B69]">
                    <EditableText
                      value={pillar.subtitle}
                      onChange={(subtitle) => updatePillar(idx, { subtitle })}
                      editMode={editMode}
                    />
                    <span className="font-display font-extrabold text-[#004542] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-xl font-extrabold text-[#004542] sm:text-2xl">
                    <EditableText
                      value={pillar.title}
                      onChange={(title) => updatePillar(idx, { title })}
                      editMode={editMode}
                    />
                  </h3>

                  <EditableText
                    value={pillar.description}
                    onChange={(description) => updatePillar(idx, { description })}
                    editMode={editMode}
                    multiline
                    as="p"
                    className="mt-2.5 text-[15px] leading-relaxed text-[#526B69]"
                  />
                </div>

                <div className="mt-5 border-t border-[#00A39D]/15 pt-4">
                  <span className="text-sm font-semibold text-[#526B69]">Fokus Output · </span>
                  <EditableText
                    value={pillar.outcome}
                    onChange={(outcome) => updatePillar(idx, { outcome })}
                    editMode={editMode}
                    className={`text-[15px] font-extrabold tracking-wide ${accent.text}`}
                  />
                </div>
              </InteractiveCard>
            );
          })}
        </div>

        {/* Unified Bottom Ecosystem Panel: Alur Dampak + Positioning + Kolaborasi Brand */}
        <div className="mt-7 grid gap-6 lg:grid-cols-12">
          {/* Left: Alur Dampak Strategis & Positioning BSI */}
          <div className="bsi-card flex flex-col justify-between bg-white p-6 sm:p-7 lg:col-span-7">
            <div>
              <div className="flex flex-col gap-3.5 border-b border-[#00A39D]/15 pb-4">
                <div>
                  <h3 className="text-lg font-extrabold text-[#004542]">
                    Alur Dampak & Positioning BSI
                  </h3>
                  <p className="text-sm text-[#526B69]">
                    Integrasi Number, Persepsi, dan Brand Love.
                  </p>
                </div>
                <div className="inline-flex flex-wrap items-center gap-1 self-start rounded-2xl bg-[#EAF3F2] p-1.5 sm:flex-nowrap sm:rounded-full sm:p-1">
                  {data.positioning.map((pos) => (
                    <button
                      key={pos}
                      type="button"
                      onClick={() => setSelectedPos(pos)}
                      className={`rounded-full px-3.5 py-1.5 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedPos === pos
                          ? 'bg-[#004542] text-white shadow-xs'
                          : 'text-[#2A4A48] hover:text-[#004542]'
                      }`}
                    >
                      {pos}
                    </button>
                  ))}
                </div>
              </div>

              <div key={selectedPos} className="animate-panel-fade mt-4 rounded-2xl bg-[#FFF3DC] px-4 py-3 text-[15px] leading-relaxed text-[#5C3D00]">
                <span className="font-extrabold text-[#004542]">{selectedPos}: </span>
                <span>
                  {POSITIONING_DETAILS[selectedPos] ?? 'Peran strategis Bank Syariah Indonesia dalam ekosistem halal.'}
                </span>
              </div>
            </div>

            <div className="mt-4 grid gap-3.5 sm:grid-cols-3">
              {data.chain.map((item, idx) => {
                const highlighted = selectedPillarIdx === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedPillarIdx(idx)}
                    className={`cursor-pointer rounded-2xl border p-4 transition-all duration-200 ${
                      highlighted
                        ? 'border-[#00A39D] bg-gradient-to-br from-[#004542] to-[#006B66] text-white shadow-md'
                        : 'border-[#00A39D]/18 bg-[#F5F9F9] text-[#004542] hover:border-[#00A39D]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-display text-sm font-bold tabular-nums ${
                          highlighted ? 'text-[#F8AD3C]' : 'text-[#006B66]'
                        }`}
                      >
                        Tahap {idx + 1}
                      </span>
                      {idx < data.chain.length - 1 && (
                        <ArrowRight className="h-4 w-4 text-[#F8AD3C]" aria-hidden="true" />
                      )}
                    </div>
                    <EditableText
                      value={item.step}
                      onChange={(step) => updateChain(idx, { step })}
                      editMode={editMode}
                      dark={highlighted}
                      as="p"
                      className={`mt-1.5 text-lg font-extrabold ${
                        highlighted ? 'text-white' : 'text-[#004542]'
                      }`}
                    />
                    <EditableText
                      value={item.detail}
                      onChange={(detail) => updateChain(idx, { detail })}
                      editMode={editMode}
                      dark={highlighted}
                      multiline
                      as="p"
                      className={`mt-1 text-sm leading-relaxed ${
                        highlighted ? 'text-white/85' : 'text-[#526B69]'
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Kolaborasi Brand (Local Brand Heroes) */}
          <div className="bsi-card flex flex-col justify-between bg-white p-6 sm:p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[#00A39D]/15 pb-4">
                <div>
                  <h3 className="text-lg font-extrabold text-[#004542]">
                    Kolaborasi Local Brand Heroes
                  </h3>
                  <p className="text-sm text-[#526B69]">
                    Pilar eksekusi Buy Local & Go Global bersama mitra pilihan.
                  </p>
                </div>
                {editMode && (
                  <button
                    type="button"
                    onClick={addCollab}
                    className="inline-flex items-center gap-1 rounded-full bg-[#00A39D] px-3.5 py-1.5 text-sm font-bold text-white hover:bg-[#006B66] cursor-pointer shrink-0"
                  >
                    <Plus className="h-4 w-4" />
                    Tambah
                  </button>
                )}
              </div>

              <div className="mt-4 space-y-3">
                {data.collaborations.map((col, idx) => (
                  <InteractiveCard
                    key={col.id}
                    className="rounded-2xl border border-[#00A39D]/16 bg-[#F5F9F9] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <EditableText
                          value={col.tier}
                          onChange={(tier) => updateCollab(idx, { tier })}
                          editMode={editMode}
                          className="text-sm font-bold text-[#006B66]"
                        />
                        {!editMode && <span className="text-[#004542]/30">·</span>}
                        <EditableText
                          value={col.brands}
                          onChange={(brands) => updateCollab(idx, { brands })}
                          editMode={editMode}
                          className="text-base font-extrabold text-[#004542]"
                        />
                      </div>
                      {editMode && (
                        <button
                          type="button"
                          onClick={() => removeCollab(idx)}
                          className="text-[#D9383A] hover:opacity-80 cursor-pointer shrink-0"
                          aria-label="Hapus kolaborasi brand"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                    <EditableText
                      value={col.note}
                      onChange={(note) => updateCollab(idx, { note })}
                      editMode={editMode}
                      multiline
                      as="p"
                      className="mt-1.5 text-sm leading-relaxed text-[#526B69]"
                    />
                  </InteractiveCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
