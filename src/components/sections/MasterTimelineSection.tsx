import React, { useMemo, useState } from 'react';
import { EditableText } from '../EditableText';
import type { DeckData, MasterTimelineStep } from '../../types/deck';

interface MasterTimelineSectionProps {
  data: DeckData['masterTimeline'];
  editMode: boolean;
  onUpdate: (next: DeckData['masterTimeline']) => void;
}

type PhaseFilter = 'all' | MasterTimelineStep['phase'];

const TIMELINE_COLUMNS = [
  'H-45',
  'H-42',
  'H-40–35',
  'H-35',
  'H-34',
  'H-32–30',
  'H-29–10',
  'H-20–7',
  'H-7–5',
  'H-3',
  'H-2',
  'H-1',
  'H',
  'H+1–2',
  'H+3',
];

const PHASE_COLOR: Record<MasterTimelineStep['phase'], string> = {
  planning: 'bg-[#00A39D]',
  production: 'bg-[#F8AD3C]',
  execution: 'bg-[#004542]',
};

const PHASE_LABEL: Record<MasterTimelineStep['phase'], string> = {
  planning: 'Perencanaan (H-45 – H-30)',
  production: 'Produksi & QC (H-29 – H-5)',
  execution: 'Eksekusi Venue (H-3 – H+3)',
};

export const MasterTimelineSection: React.FC<MasterTimelineSectionProps> = ({
  data,
  editMode,
  onUpdate,
}) => {
  const [phaseFilter, setPhaseFilter] = useState<PhaseFilter>('all');
  const [selectedStepId, setSelectedStepId] = useState<string>(data.steps[0]?.id ?? '');

  const filteredSteps = useMemo(() => {
    if (phaseFilter === 'all') return data.steps;
    return data.steps.filter((s) => s.phase === phaseFilter);
  }, [data.steps, phaseFilter]);

  const activeStep = useMemo(
    () => data.steps.find((s) => s.id === selectedStepId) ?? filteredSteps[0],
    [data.steps, selectedStepId, filteredSteps]
  );

  const updateStep = (id: string, patch: Partial<MasterTimelineStep>) => {
    const next = data.steps.map((s) => (s.id === id ? { ...s, ...patch } : s));
    onUpdate({ ...data, steps: next });
  };

  return (
    <section id="master-timeline" className="reveal-section bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
          <div className="max-w-2xl xl:max-w-xl">
            <p className="text-sm font-bold tracking-wide text-[#006B66]">
              10. Master Production Timeline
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

          <div className="inline-flex flex-wrap items-center gap-1 self-start rounded-2xl bg-[#EAF3F2] p-1.5 sm:flex-nowrap sm:rounded-full sm:p-1">
            {(
              [
                { id: 'all', label: `Semua (${data.steps.length})` },
                { id: 'planning', label: 'Perencanaan' },
                { id: 'production', label: 'Produksi & QC' },
                { id: 'execution', label: 'Eksekusi Venue' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPhaseFilter(tab.id)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  phaseFilter === tab.id
                    ? 'bg-[#004542] text-white shadow-xs'
                    : 'text-[#2A4A48] hover:text-[#004542]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Milestone Detail Inspector */}
        {activeStep && (
          <div
            key={activeStep.id}
            className="animate-panel-fade bsi-card mt-9 flex flex-col justify-between gap-4 bg-[#F5F9F9] px-6 py-5 sm:flex-row sm:items-center"
          >
            <div>
              <p className="text-sm font-bold text-[#006B66]">
                Tahap {String(activeStep.order).padStart(2, '0')} · {PHASE_LABEL[activeStep.phase]}
              </p>
              <h3 className="mt-1 text-xl font-extrabold text-[#004542]">
                {activeStep.agenda}
              </h3>
              <p className="mt-1.5 text-[15px] text-[#526B69]">
                <EditableText
                  value={activeStep.deliverable}
                  onChange={(deliverable) => updateStep(activeStep.id, { deliverable })}
                  editMode={editMode}
                />
              </p>
            </div>
            <div className="shrink-0 rounded-2xl bg-[#FFF3DC] px-5 py-3 text-left sm:text-right">
              <EditableText
                value={activeStep.periodCode}
                onChange={(periodCode) => updateStep(activeStep.id, { periodCode })}
                editMode={editMode}
                as="p"
                className="font-display text-xl font-extrabold text-[#8E5600] tabular-nums"
              />
              <EditableText
                value={activeStep.weekLabel}
                onChange={(weekLabel) => updateStep(activeStep.id, { weekLabel })}
                editMode={editMode}
                as="p"
                className="text-sm font-bold text-[#8E5600]/90"
              />
            </div>
          </div>
        )}

        {/* Interactive 14-Step Gantt Chart */}
        <div className="mt-6 overflow-x-auto rounded-3xl border border-[#00A39D]/20 bg-white shadow-[0_14px_36px_rgba(0,69,66,0.10)]">
          <div className="min-w-[1000px]">
            {/* Gantt Header */}
            <div className="grid grid-cols-12 border-b border-[#00A39D]/15 bg-[#004542] text-white">
              <div className="col-span-4 px-5 py-4 text-sm font-extrabold">
                Agenda Tahapan Produksi
              </div>
              <div className="col-span-8 grid grid-cols-[repeat(15,minmax(0,1fr))] border-l border-white/15">
                {TIMELINE_COLUMNS.map((col) => (
                  <div
                    key={col}
                    className="border-r border-white/10 px-1 py-4 text-center font-display text-xs font-bold text-white/90 last:border-r-0"
                  >
                    {col}
                  </div>
                ))}
              </div>
            </div>

            {/* Gantt Rows */}
            <div className="divide-y divide-[#00A39D]/12">
              {filteredSteps.map((step) => {
                const selected = activeStep?.id === step.id;
                const leftPct = (step.startCol / 15) * 100;
                const widthPct = (step.spanCols / 15) * 100;

                return (
                  <div
                    key={step.id}
                    onClick={() => setSelectedStepId(step.id)}
                    className={`grid cursor-pointer grid-cols-12 items-center transition-colors ${
                      selected ? 'bg-[#EAF7F6]' : 'hover:bg-[#F5F9F9]'
                    }`}
                  >
                    <div className="col-span-4 flex items-center gap-3 px-5 py-3.5">
                      <span className="font-display text-sm font-extrabold text-[#006B66] tabular-nums">
                        {String(step.order).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <EditableText
                          value={step.agenda}
                          onChange={(agenda) => updateStep(step.id, { agenda })}
                          editMode={editMode}
                          className="truncate text-sm font-extrabold text-[#004542]"
                        />
                        <p className="font-display text-[13px] font-semibold text-[#526B69] tabular-nums">
                          {step.periodCode} · {step.weekLabel}
                        </p>
                      </div>
                    </div>

                    <div className="relative col-span-8 h-12 border-l border-[#00A39D]/12 px-1">
                      <div
                        className="absolute inset-y-2.5 flex items-center transition-all duration-300"
                        style={{
                          left: `${leftPct}%`,
                          width: `${Math.max(widthPct, 6.66)}%`,
                        }}
                      >
                        <div
                          title={`${step.agenda}: ${step.periodCode} (${step.weekLabel})`}
                          className={`h-7 w-full rounded-lg px-2 font-display text-[13px] font-extrabold leading-7 shadow-xs truncate ${
                            PHASE_COLOR[step.phase]
                          } ${step.phase === 'production' ? 'text-[#002F2D]' : 'text-white'} ${
                            selected ? 'ring-2 ring-[#004542]/45' : ''
                          }`}
                        >
                          {step.periodCode}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
