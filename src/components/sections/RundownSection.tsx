import React, { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { GeometricBackdrop } from '../GeometricBackdrop';
import { EditableText } from '../EditableText';
import { InteractiveCard } from '../InteractiveCard';
import type { DeckData } from '../../types/deck';

interface RundownSectionProps {
  data: DeckData['rundown'];
  editMode: boolean;
  parallaxY: number;
  onUpdate: (next: DeckData['rundown']) => void;
}

export const RundownSection: React.FC<RundownSectionProps> = ({
  data,
  editMode,
  parallaxY,
  onUpdate,
}) => {
  const [activeDayIdx, setActiveDayIdx] = useState(0);
  const [onlyHighlights, setOnlyHighlights] = useState(false);
  const [activeRhythmIdx, setActiveRhythmIdx] = useState(0);

  const currentDay = data.days[activeDayIdx] ?? data.days[0];

  const displayedSlots = useMemo(() => {
    if (!onlyHighlights || editMode) return currentDay.slots;
    return currentDay.slots.filter((s) => s.highlight);
  }, [currentDay.slots, onlyHighlights, editMode]);

  const updateDay = (patch: Partial<DeckData['rundown']['days'][number]>) => {
    const next = data.days.map((d, i) => (i === activeDayIdx ? { ...d, ...patch } : d));
    onUpdate({ ...data, days: next });
  };

  const updateOverview = (
    idx: number,
    patch: Partial<DeckData['rundown']['dailyOverview'][number]>
  ) => {
    const next = data.dailyOverview.map((ov, i) => (i === idx ? { ...ov, ...patch } : ov));
    onUpdate({ ...data, dailyOverview: next });
  };

  const updateSlot = (
    slotIdx: number,
    patch: Partial<DeckData['rundown']['days'][number]['slots'][number]>
  ) => {
    const nextSlots = currentDay.slots.map((s, i) => (i === slotIdx ? { ...s, ...patch } : s));
    updateDay({ slots: nextSlots });
  };

  const addSlot = () => {
    updateDay({
      slots: [
        ...currentDay.slots,
        { id: `slot-${Date.now()}`, time: '20.00 – 20.30', activity: 'Agenda Baru' },
      ],
    });
  };

  const removeSlot = (slotIdx: number) => {
    updateDay({
      slots: currentDay.slots.filter((_, i) => i !== slotIdx),
    });
  };

  return (
    <section
      id="rundown"
      className="bsi-dark-band reveal-section relative overflow-hidden py-20 text-white lg:py-24"
    >
      <GeometricBackdrop variant="emerald" parallaxY={(parallaxY - 3200) * 0.05} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold tracking-wide text-[#F8AD3C]">
            06. Program Harian & Susunan Acara
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
            <EditableText
              value={data.heading}
              onChange={(heading) => onUpdate({ ...data, heading })}
              editMode={editMode}
              dark
              as="span"
            />
          </h2>
          <EditableText
            value={data.subheading}
            onChange={(subheading) => onUpdate({ ...data, subheading })}
            editMode={editMode}
            dark
            multiline
            as="p"
            className="mt-3 text-base leading-relaxed text-white/85 sm:text-[17px]"
          />
        </div>

        {/* Daily Rhythm Overview (Slide 21) */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.dailyOverview.map((block, idx) => {
            const active = activeRhythmIdx === idx;
            return (
              <InteractiveCard
                key={block.id}
                spotColor="rgba(248, 173, 60, 0.14)"
                onClick={() => setActiveRhythmIdx(idx)}
                className={`cursor-pointer rounded-2xl border p-5 ${
                  active
                    ? 'border-[#F8AD3C] bg-white/16 shadow-lg'
                    : 'border-white/15 bg-white/10 hover:border-white/30'
                }`}
              >
                <EditableText
                  value={block.period}
                  onChange={(period) => updateOverview(idx, { period })}
                  editMode={editMode}
                  dark
                  as="p"
                  className="font-display text-sm font-extrabold text-[#F8AD3C]"
                />
                <h3 className="mt-1.5 text-lg font-extrabold text-white">
                  <EditableText
                    value={block.title}
                    onChange={(title) => updateOverview(idx, { title })}
                    editMode={editMode}
                    dark
                  />
                </h3>
                <EditableText
                  value={block.detail}
                  onChange={(detail) => updateOverview(idx, { detail })}
                  editMode={editMode}
                  dark
                  multiline
                  as="p"
                  className="mt-1.5 text-sm leading-relaxed text-white/85"
                />
              </InteractiveCard>
            );
          })}
        </div>

        {/* 4-Day Switcher & Highlight Filter */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Pilih Hari Rundown">
            {data.days.map((day, idx) => {
              const active = idx === activeDayIdx;
              return (
                <button
                  key={day.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveDayIdx(idx)}
                  className={`rounded-full px-5 py-2.5 text-[15px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#F8AD3C] text-[#002F2D] shadow-md'
                      : 'border border-white/20 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {day.dayLabel}
                </button>
              );
            })}
          </div>

          {!editMode && (
            <div className="inline-flex items-center gap-1 rounded-full bg-white/12 p-1">
              <button
                type="button"
                onClick={() => setOnlyHighlights(false)}
                className={`rounded-full px-4 py-1.5 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  !onlyHighlights ? 'bg-[#00A39D] text-white' : 'text-white/80 hover:text-white'
                }`}
              >
                Semua Sesi
              </button>
              <button
                type="button"
                onClick={() => setOnlyHighlights(true)}
                className={`rounded-full px-4 py-1.5 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  onlyHighlights ? 'bg-[#00A39D] text-white' : 'text-white/80 hover:text-white'
                }`}
              >
                Sorotan Utama
              </button>
            </div>
          )}
        </div>

        {/* Active Day Schedule in crisp white rundown-wrapper matching reference HTML */}
        <div
          key={`${currentDay.id}-${onlyHighlights}`}
          className="animate-panel-fade mt-6 rounded-3xl border border-[#00A39D]/20 bg-white p-6 text-[#142B2A] shadow-[0_24px_54px_rgba(0,69,66,0.2)] sm:p-9"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#00A39D]/15 pb-5">
            <div>
              <h3 className="text-xl font-extrabold text-[#004542] sm:text-2xl">
                <EditableText
                  value={currentDay.dayLabel}
                  onChange={(dayLabel) => updateDay({ dayLabel })}
                  editMode={editMode}
                />
              </h3>
              <p className="mt-1 text-[15px] font-bold text-[#8E5600]">
                Fokus:{' '}
                <EditableText
                  value={currentDay.focus}
                  onChange={(focus) => updateDay({ focus })}
                  editMode={editMode}
                />
              </p>
            </div>
            {editMode && (
              <button
                type="button"
                onClick={addSlot}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#00A39D] px-4 py-2 text-sm font-bold text-white hover:bg-[#006B66] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Tambah Sesi
              </button>
            )}
          </div>

          <div className="mt-5 grid gap-3 lg:grid-cols-2">
            {displayedSlots.map((slot) => {
              const realIdx = currentDay.slots.findIndex((s) => s.id === slot.id);
              return (
                <div
                  key={slot.id}
                  className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-4 transition-transform duration-200 hover:translate-x-1 ${
                    slot.highlight
                      ? 'bg-[#FFF3DC] text-[#142B2A]'
                      : 'bg-[#F5F9F9] text-[#142B2A]'
                  }`}
                >
                  <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                    <div className="shrink-0 sm:min-w-[125px]">
                      <EditableText
                        value={slot.time}
                        onChange={(time) => updateSlot(realIdx, { time })}
                        editMode={editMode}
                        className={`font-display text-sm font-extrabold tabular-nums ${
                          slot.highlight ? 'text-[#8E5600]' : 'text-[#006B66]'
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <EditableText
                        value={slot.activity}
                        onChange={(activity) => updateSlot(realIdx, { activity })}
                        editMode={editMode}
                        className={`text-[15px] leading-snug ${
                          slot.highlight ? 'font-extrabold text-[#004542]' : 'font-semibold text-[#142B2A]'
                        }`}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {slot.highlight && !editMode && (
                      <span className="text-sm font-extrabold text-[#8E5600] whitespace-nowrap">
                        Sorotan
                      </span>
                    )}
                    {editMode && (
                      <button
                        type="button"
                        onClick={() => updateSlot(realIdx, { highlight: !slot.highlight })}
                        className={`rounded-full px-3 py-1 text-sm font-bold cursor-pointer ${
                          slot.highlight
                            ? 'bg-[#F8AD3C] text-[#002F2D]'
                            : 'bg-white text-[#526B69] hover:bg-[#EAF3F2]'
                        }`}
                      >
                        Sorot
                      </button>
                    )}
                    {editMode && (
                      <button
                        type="button"
                        onClick={() => removeSlot(realIdx)}
                        className="text-[#D9383A] hover:opacity-80 cursor-pointer"
                        aria-label="Hapus sesi"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
