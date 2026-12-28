import React, { useState } from 'react';
import { ArrowRight, Plus, Trash2 } from 'lucide-react';
import { EditableText } from '../EditableText';
import { InteractiveCard } from '../InteractiveCard';
import type { DeckData } from '../../types/deck';

interface BusinessSectionProps {
  data: DeckData['business'];
  editMode: boolean;
  onUpdate: (next: DeckData['business']) => void;
}

export const BusinessSection: React.FC<BusinessSectionProps> = ({
  data,
  editMode,
  onUpdate,
}) => {
  const [simCustomers, setSimCustomers] = useState(100);
  const [simCities, setSimCities] = useState(12);
  const [activeProductId, setActiveProductId] = useState('day-1');

  const topUpPerSessionMiliar = (simCustomers * 150) / 1000; // 150 Jt per nasabah -> Miliar
  const totalPreEventPerCity = topUpPerSessionMiliar * 2; // Ustad + Artis
  const totalPreEventNational = totalPreEventPerCity * simCities;

  const updateStage = (
    idx: number,
    patch: Partial<DeckData['business']['stages'][number]>
  ) => {
    const next = data.stages.map((s, i) => (i === idx ? { ...s, ...patch } : s));
    onUpdate({ ...data, stages: next });
  };

  const updateStageItem = (
    stageIdx: number,
    itemIdx: number,
    patch: { heading?: string; detail?: string }
  ) => {
    const stage = data.stages[stageIdx];
    const items = stage.items.map((it, i) => (i === itemIdx ? { ...it, ...patch } : it));
    updateStage(stageIdx, { items });
  };

  const addStageItem = (stageIdx: number) => {
    const stage = data.stages[stageIdx];
    updateStage(stageIdx, {
      items: [
        ...stage.items,
        { id: `bi-${Date.now()}`, heading: 'Program Baru', detail: 'Keterangan potensi bisnis.' },
      ],
    });
  };

  const removeStageItem = (stageIdx: number, itemIdx: number) => {
    const stage = data.stages[stageIdx];
    updateStage(stageIdx, { items: stage.items.filter((_, i) => i !== itemIdx) });
  };

  return (
    <section id="bisnis" className="reveal-section bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold tracking-wide text-[#006B66]">
            03. Skema Akuisisi & Konversi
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

        {/* Interactive Pre-Event Priority Top-Up Calculator */}
        <div className="bsi-card mt-9 bg-[#F5F9F9] p-6 sm:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-bold text-[#006B66]">
                Simulasi Potensi Top Up Nasabah Prioritas (Pre-Event)
              </p>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between text-sm font-bold text-[#004542]">
                    <label htmlFor="sim-nasabah">Nasabah per Sesi Meet & Greet</label>
                    <span className="font-display tabular-nums">{simCustomers} Nasabah</span>
                  </div>
                  <input
                    id="sim-nasabah"
                    type="range"
                    min={50}
                    max={200}
                    step={10}
                    value={simCustomers}
                    onChange={(e) => setSimCustomers(Number(e.target.value))}
                    className="mt-2.5 w-full accent-[#00A39D] cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm font-bold text-[#004542]">
                    <label htmlFor="sim-kota">Cakupan Kota Pelaksanaan</label>
                    <span className="font-display tabular-nums">{simCities} Kota</span>
                  </div>
                  <input
                    id="sim-kota"
                    type="range"
                    min={1}
                    max={12}
                    step={1}
                    value={simCities}
                    onChange={(e) => setSimCities(Number(e.target.value))}
                    className="mt-2.5 w-full accent-[#F8AD3C] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-4 rounded-2xl bg-gradient-to-br from-[#004542] to-[#006B66] p-6 text-white shadow-md sm:grid-cols-2 lg:col-span-5">
              <div>
                <p className="text-sm text-white/80">Potensi per Kota (2 Sesi)</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#F8AD3C] tabular-nums sm:text-3xl">
                  Rp {totalPreEventPerCity.toLocaleString('id-ID')} M
                </p>
              </div>
              <div>
                <p className="text-sm text-white/80">Proyeksi {simCities} Kota</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#5ADBD5] tabular-nums sm:text-3xl">
                  Rp {totalPreEventNational.toLocaleString('id-ID')} M
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 End-to-End Business Stages */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {data.stages.map((stage, stageIdx) => (
            <InteractiveCard
              key={stage.id}
              className="bsi-card flex flex-col justify-between bg-white p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <EditableText
                    value={stage.phase}
                    onChange={(phase) => updateStage(stageIdx, { phase })}
                    editMode={editMode}
                    className="font-display text-sm font-extrabold text-[#006B66] tabular-nums"
                  />
                  {stageIdx < data.stages.length - 1 && (
                    <ArrowRight className="hidden h-5 w-5 text-[#F8AD3C] lg:block" aria-hidden="true" />
                  )}
                </div>

                <h3 className="mt-3 text-xl font-extrabold text-[#004542] sm:text-2xl">
                  <EditableText
                    value={stage.title}
                    onChange={(title) => updateStage(stageIdx, { title })}
                    editMode={editMode}
                  />
                </h3>

                <EditableText
                  value={stage.subtitle}
                  onChange={(subtitle) => updateStage(stageIdx, { subtitle })}
                  editMode={editMode}
                  multiline
                  as="p"
                  className="mt-2 text-[15px] leading-relaxed text-[#526B69]"
                />

                <div className="mt-6 space-y-2.5 border-t border-[#00A39D]/15 pt-5">
                  {stage.items.map((item, itemIdx) => {
                    const isActive = activeProductId === item.id;
                    return (
                      <div
                        key={item.id}
                        onClick={() => setActiveProductId(item.id)}
                        className={`cursor-pointer rounded-xl border px-4 py-3.5 transition-colors ${
                          isActive
                            ? 'border-[#00A39D] bg-[#F5F9F9]'
                            : 'border-transparent bg-[#F5F9F9]/70 hover:border-[#00A39D]/35 hover:bg-[#F5F9F9]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <EditableText
                            value={item.heading}
                            onChange={(heading) => updateStageItem(stageIdx, itemIdx, { heading })}
                            editMode={editMode}
                            as="p"
                            className="text-[15px] font-bold text-[#004542]"
                          />
                          {editMode && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeStageItem(stageIdx, itemIdx);
                              }}
                              className="shrink-0 text-[#D9383A] hover:opacity-80 cursor-pointer"
                              aria-label="Hapus item"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                        <EditableText
                          value={item.detail}
                          onChange={(detail) => updateStageItem(stageIdx, itemIdx, { detail })}
                          editMode={editMode}
                          multiline
                          as="p"
                          className="mt-1 text-sm leading-relaxed text-[#526B69]"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {editMode && (
                <button
                  type="button"
                  onClick={() => addStageItem(stageIdx)}
                  className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#00A39D]/40 bg-white px-4 py-2 text-sm font-bold text-[#004542] hover:bg-[#00A39D] hover:text-white transition-colors cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  Tambah Item
                </button>
              )}
            </InteractiveCard>
          ))}
        </div>
      </div>
    </section>
  );
};
