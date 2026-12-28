import React, { useState } from 'react';
import { Clock } from 'lucide-react';
import { GeometricBackdrop } from '../GeometricBackdrop';
import { EditableText } from '../EditableText';
import { InteractiveCard } from '../InteractiveCard';
import type { DeckData } from '../../types/deck';

interface TimelineSectionProps {
  data: DeckData['timeline'];
  organizer: string;
  editMode: boolean;
  parallaxY: number;
  onUpdate: (next: DeckData['timeline']) => void;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({
  data,
  organizer,
  editMode,
  parallaxY,
  onUpdate,
}) => {
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [selectedReportIdx, setSelectedReportIdx] = useState(0);

  const updateDay = (
    idx: number,
    patch: Partial<DeckData['timeline']['days'][number]>
  ) => {
    const next = data.days.map((d, i) => (i === idx ? { ...d, ...patch } : d));
    onUpdate({ ...data, days: next });
  };

  const updateReport = (
    idx: number,
    patch: Partial<DeckData['timeline']['reports'][number]>
  ) => {
    const next = data.reports.map((r, i) => (i === idx ? { ...r, ...patch } : r));
    onUpdate({ ...data, reports: next });
  };

  const activeDay = data.days[selectedDayIdx] ?? data.days[0];

  return (
    <section
      id="timeline"
      className="reveal-section relative overflow-hidden bg-[#EEF6F6] pt-20 lg:pt-24"
    >
      <GeometricBackdrop variant="light" parallaxY={(parallaxY - 5200) * 0.04} />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold tracking-wide text-[#006B66]">
            11. Operasional Venue & Pelaporan Harian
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
          <p className="mt-3 inline-flex items-center gap-2 text-[15px] font-bold text-[#9A5B00]">
            <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
            <EditableText
              value={data.masterNote}
              onChange={(masterNote) => onUpdate({ ...data, masterNote })}
              editMode={editMode}
            />
          </p>
        </div>

        {/* Interactive 7-Day Venue Phase Stepper */}
        <div className="mt-9 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
          {data.days.map((d, idx) => {
            const selected = idx === selectedDayIdx;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDayIdx(idx)}
                className={`rounded-2xl border px-3.5 py-3.5 text-left transition-all duration-200 cursor-pointer ${
                  selected
                    ? 'border-[#004542] bg-[#004542] text-white shadow-md'
                    : 'border-[#00A39D]/20 bg-white text-[#004542] shadow-xs hover:border-[#00A39D]'
                }`}
              >
                <p
                  className={`font-display text-sm font-extrabold tabular-nums ${
                    selected
                      ? 'text-[#F8AD3C]'
                      : d.stageType === 'event'
                      ? 'text-[#006B66]'
                      : 'text-[#9A5B00]'
                  }`}
                >
                  {d.phaseCode}
                </p>
                <p className="mt-0.5 text-base font-extrabold">{d.day}</p>
                <p
                  className={`mt-1 truncate text-sm ${
                    selected ? 'text-white/85' : 'text-[#526B69]'
                  }`}
                >
                  {d.activity}
                </p>
              </button>
            );
          })}
        </div>

        {activeDay && (
          <div
            key={activeDay.id}
            className="animate-panel-fade bsi-card mt-5 bg-white p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-sm font-extrabold text-[#006B66] tabular-nums">
                {activeDay.day} · {activeDay.phaseCode}
              </p>
              <span className="text-sm font-bold text-[#8E5600]">
                {activeDay.stageType === 'prep' ? 'Persiapan Konstruksi' : 'Pelaksanaan Event'}
              </span>
            </div>
            <h3 className="mt-1.5 text-xl font-extrabold text-[#004542]">{activeDay.activity}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-[#526B69]">{activeDay.details}</p>
          </div>
        )}

        {/* Full 7-Day Venue Table matching reference timeline-table */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-[#00A39D]/20 bg-white shadow-[0_14px_36px_rgba(0,69,66,0.10)]">
          <div className="hidden bg-[#004542] px-6 py-4 text-sm font-extrabold tracking-wide text-white sm:grid sm:grid-cols-12 sm:gap-4">
            <div className="sm:col-span-3">Hari & Periode</div>
            <div className="sm:col-span-4">Aktivitas Utama</div>
            <div className="sm:col-span-5">Detail Pekerjaan di Venue Mall</div>
          </div>
          <div className="divide-y divide-[#00A39D]/15">
            {data.days.map((d, idx) => (
              <div
                key={d.id}
                onClick={() => setSelectedDayIdx(idx)}
                className={`grid cursor-pointer gap-3 px-6 py-4.5 transition-colors sm:grid-cols-12 sm:items-center sm:gap-4 ${
                  selectedDayIdx === idx ? 'bg-[#EAF7F6]' : 'hover:bg-[#F5F9F9]'
                }`}
              >
                <div className="flex items-center gap-3 sm:col-span-3">
                  <span
                    className={`rounded-lg px-2.5 py-1 font-display text-sm font-extrabold tabular-nums ${
                      d.stageType === 'event'
                        ? 'bg-[#00A39D] text-white'
                        : 'bg-[#FFF3DC] text-[#8E5600]'
                    }`}
                  >
                    {d.phaseCode}
                  </span>
                  <span className="text-[15px] font-extrabold text-[#004542]">
                    <EditableText
                      value={d.day}
                      onChange={(day) => updateDay(idx, { day })}
                      editMode={editMode}
                    />
                  </span>
                </div>

                <div className="sm:col-span-4">
                  <EditableText
                    value={d.activity}
                    onChange={(activity) => updateDay(idx, { activity })}
                    editMode={editMode}
                    as="p"
                    className="text-[15px] font-extrabold text-[#004542]"
                  />
                </div>

                <div className="sm:col-span-5">
                  <EditableText
                    value={d.details}
                    onChange={(details) => updateDay(idx, { details })}
                    editMode={editMode}
                    multiline
                    as="p"
                    className="text-[15px] leading-relaxed text-[#526B69]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Daily Evaluation Reports */}
        <div className="mt-14">
          <h3 className="text-2xl font-extrabold text-[#004542]">
            <EditableText
              value={data.reportsHeading}
              onChange={(reportsHeading) => onUpdate({ ...data, reportsHeading })}
              editMode={editMode}
            />
          </h3>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.reports.map((rep, idx) => {
              const active = selectedReportIdx === idx;
              return (
                <InteractiveCard
                  key={rep.id}
                  onClick={() => setSelectedReportIdx(idx)}
                  className={`bsi-card cursor-pointer p-6 ${
                    active
                      ? 'border-[#004542] bg-gradient-to-br from-[#004542] to-[#006B66] text-white'
                      : 'bg-white text-[#004542]'
                  }`}
                >
                  <span
                    className={`font-display text-sm font-extrabold tabular-nums ${
                      active ? 'text-[#F8AD3C]' : 'text-[#006B66]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <EditableText
                    value={rep.title}
                    onChange={(title) => updateReport(idx, { title })}
                    editMode={editMode}
                    dark={active}
                    as="h4"
                    className={`mt-2 text-lg font-extrabold ${active ? 'text-white' : 'text-[#004542]'}`}
                  />
                  <EditableText
                    value={rep.description}
                    onChange={(description) => updateReport(idx, { description })}
                    editMode={editMode}
                    dark={active}
                    multiline
                    as="p"
                    className={`mt-2 text-[15px] leading-relaxed ${
                      active ? 'text-white/90' : 'text-[#526B69]'
                    }`}
                  />
                </InteractiveCard>
              );
            })}
          </div>
        </div>
      </div>

      {/* Closing Corporate Footer matching reference HTML */}
      <footer className="bg-[#004542] px-6 pb-28 pt-12 text-center text-white/85">
        <div className="mx-auto max-w-4xl">
          <h3 className="font-display text-xl font-extrabold text-white sm:text-2xl">
            PT Bank Syariah Indonesia Tbk — {organizer}
          </h3>
          <p className="mt-2 text-base font-semibold text-[#F8AD3C]">
            BSI Fest Ramadan 2027 · Buy Local Go Global
          </p>
          <p className="mt-3 text-sm text-white/75">
            www.bankbsi.co.id · Call 14040 · @banksyariahindonesia · @lifewithbsi
          </p>
        </div>
      </footer>
    </section>
  );
};
