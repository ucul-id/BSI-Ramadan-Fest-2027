import React, { useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { EditableText } from '../EditableText';
import { InteractiveCard } from '../InteractiveCard';
import type { DeckData, EventPillarData } from '../../types/deck';

interface PillarsSectionProps {
  data: DeckData['eventPillars'];
  editMode: boolean;
  onUpdate: (next: DeckData['eventPillars']) => void;
}

export const PillarsSection: React.FC<PillarsSectionProps> = ({
  data,
  editMode,
  onUpdate,
}) => {
  const [activeId, setActiveId] = useState<EventPillarData['id']>('market');
  const [selectedHighlightIdx, setSelectedHighlightIdx] = useState<number>(0);

  const activePillar = data.items.find((p) => p.id === activeId) ?? data.items[0];
  const activeIdx = data.items.findIndex((p) => p.id === activePillar.id);

  const updateActive = (patch: Partial<EventPillarData>) => {
    const next = data.items.map((p, i) => (i === activeIdx ? { ...p, ...patch } : p));
    onUpdate({ ...data, items: next });
  };

  const updateHighlight = (idx: number, val: string) => {
    const next = [...activePillar.highlights];
    next[idx] = val;
    updateActive({ highlights: next });
  };

  const addHighlight = () => {
    updateActive({ highlights: [...activePillar.highlights, 'Item Baru'] });
  };

  const removeHighlight = (idx: number) => {
    updateActive({ highlights: activePillar.highlights.filter((_, i) => i !== idx) });
  };

  const updateSecondaryItem = (groupIdx: number, itemIdx: number, val: string) => {
    if (!activePillar.secondaryGroups) return;
    const nextGroups = activePillar.secondaryGroups.map((g, gi) =>
      gi === groupIdx
        ? { ...g, items: g.items.map((it, ii) => (ii === itemIdx ? val : it)) }
        : g
    );
    updateActive({ secondaryGroups: nextGroups });
  };

  return (
    <section id="pilar" className="reveal-section bg-[#EEF6F6] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold tracking-wide text-[#006B66]">
            04. Struktur Program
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

        {/* Interactive 4-Pillar Pill Tab Switcher */}
        <div
          className="mt-9 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="4 Pilar Event"
        >
          {data.items.map((pillar, idx) => {
            const selected = pillar.id === activePillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setActiveId(pillar.id);
                  setSelectedHighlightIdx(0);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-[15px] font-bold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  selected
                    ? 'bg-gradient-to-br from-[#00A39D] to-[#006B66] text-white shadow-[0_8px_20px_rgba(0,163,157,0.25)]'
                    : 'border border-[#00A39D]/20 bg-white text-[#526B69] hover:border-[#00A39D] hover:text-[#004542]'
                }`}
              >
                <span className="font-display text-sm font-extrabold opacity-80 tabular-nums">
                  0{idx + 1}
                </span>
                {pillar.label}
              </button>
            );
          })}
        </div>

        {/* Active Pillar Content */}
        <div
          key={activePillar.id}
          className="animate-panel-fade mt-6 rounded-3xl border border-[#00A39D]/18 bg-white p-7 shadow-[0_14px_36px_rgba(0,69,66,0.10)] sm:p-10"
        >
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-bold text-[#006B66]">{activePillar.label}</p>
              <h3 className="mt-2 text-2xl font-extrabold text-[#004542] sm:text-3xl">
                <EditableText
                  value={activePillar.title}
                  onChange={(title) => updateActive({ title })}
                  editMode={editMode}
                />
              </h3>
              <EditableText
                value={activePillar.description}
                onChange={(description) => updateActive({ description })}
                editMode={editMode}
                multiline
                as="p"
                className="mt-4 text-[15px] leading-relaxed text-[#526B69] sm:text-base"
              />
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-base font-extrabold text-[#004542]">
                  {activePillar.id === 'market'
                    ? 'Produk & Layanan Utama'
                    : 'Program & Aktivasi Utama'}
                </h4>
                {editMode && (
                  <button
                    type="button"
                    onClick={addHighlight}
                    className="inline-flex items-center gap-1 rounded-full bg-[#00A39D] px-3.5 py-1.5 text-sm font-bold text-white hover:bg-[#006B66] cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    Tambah
                  </button>
                )}
              </div>

              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {activePillar.highlights.map((hl, idx) => {
                  const activeItem = selectedHighlightIdx === idx;
                  return (
                    <li key={`${activePillar.id}-${idx}`}>
                      <InteractiveCard
                        as="div"
                        onClick={() => setSelectedHighlightIdx(idx)}
                        className={`flex cursor-pointer items-start justify-between gap-2 rounded-2xl border px-4 py-3.5 text-[15px] font-bold transition-colors ${
                          activeItem
                            ? 'border-[#00A39D] bg-[#EAF7F6] text-[#004542]'
                            : 'border-[#00A39D]/18 bg-[#F5F9F9] text-[#004542] hover:border-[#00A39D]'
                        }`}
                      >
                        <div className="flex flex-1 items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00A39D]" aria-hidden="true" />
                          <EditableText
                            value={hl}
                            onChange={(val) => updateHighlight(idx, val)}
                            editMode={editMode}
                            className="flex-1"
                          />
                        </div>
                        {editMode && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeHighlight(idx);
                            }}
                            className="shrink-0 text-[#D9383A] hover:opacity-80 cursor-pointer"
                            aria-label="Hapus item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </InteractiveCard>
                    </li>
                  );
                })}
              </ul>

              {activePillar.secondaryGroups && activePillar.secondaryGroups.length > 0 && (
                <div
                  className={`mt-8 grid gap-5 border-t border-[#00A39D]/15 pt-6 ${
                    activePillar.secondaryGroups.length > 1 ? 'sm:grid-cols-2' : ''
                  }`}
                >
                  {activePillar.secondaryGroups.map((group, gIdx) => {
                    const isPeakGroup = gIdx === 1;
                    return (
                      <div
                        key={group.groupTitle}
                        className={`rounded-2xl p-5 ${
                          isPeakGroup ? 'bg-[#FFF3DC]' : 'bg-[#F5F9F9]'
                        }`}
                      >
                        <h5
                          className={`border-b pb-2.5 text-sm font-extrabold tracking-wide ${
                            isPeakGroup
                              ? 'border-[#F8AD3C]/40 text-[#8E5600]'
                              : 'border-[#00A39D]/20 text-[#006B66]'
                          }`}
                        >
                          {group.groupTitle}
                        </h5>
                        <ul className="mt-3 space-y-2 text-[15px] font-medium text-[#142B2A]">
                          {group.items.map((gi, itemIdx) => (
                            <li key={`${gIdx}-${itemIdx}`} className="leading-snug">
                              <EditableText
                                value={gi}
                                onChange={(val) => updateSecondaryItem(gIdx, itemIdx, val)}
                                editMode={editMode}
                              />
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
