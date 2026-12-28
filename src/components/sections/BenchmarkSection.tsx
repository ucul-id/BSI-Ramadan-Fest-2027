import React, { useMemo, useState } from 'react';
import { GeometricBackdrop } from '../GeometricBackdrop';
import { EditableText } from '../EditableText';
import { InteractiveCard } from '../InteractiveCard';
import type { DeckData } from '../../types/deck';

interface BenchmarkSectionProps {
  data: DeckData['benchmark'];
  editMode: boolean;
  parallaxY: number;
  onUpdate: (next: DeckData['benchmark']) => void;
}

type SortKey = 'transaction' | 'noa' | 'visitors';

export const BenchmarkSection: React.FC<BenchmarkSectionProps> = ({
  data,
  editMode,
  parallaxY,
  onUpdate,
}) => {
  const [sortKey, setSortKey] = useState<SortKey>('transaction');
  const [selectedCityId, setSelectedCityId] = useState<string>(data.cities[0]?.id ?? '');

  const sortedCities = useMemo(() => {
    return [...data.cities].sort((a, b) => b[sortKey] - a[sortKey]);
  }, [data.cities, sortKey]);

  const maxValue = useMemo(() => {
    if (sortedCities.length === 0) return 1;
    return Math.max(1, ...sortedCities.map((c) => c[sortKey]));
  }, [sortedCities, sortKey]);

  const totals = useMemo(() => {
    return data.cities.reduce(
      (acc, c) => ({
        transaction: acc.transaction + c.transaction,
        noa: acc.noa + c.noa,
        visitors: acc.visitors + c.visitors,
      }),
      { transaction: 0, noa: 0, visitors: 0 }
    );
  }, [data.cities]);

  const selectedCity = useMemo(
    () => data.cities.find((c) => c.id === selectedCityId) ?? sortedCities[0],
    [data.cities, selectedCityId, sortedCities]
  );

  const updateCity = (
    id: string,
    patch: Partial<DeckData['benchmark']['cities'][number]>
  ) => {
    const next = data.cities.map((c) => (c.id === id ? { ...c, ...patch } : c));
    onUpdate({ ...data, cities: next });
  };

  return (
    <section
      id="capaian"
      className="bsi-dark-band reveal-section relative overflow-hidden py-20 text-white lg:py-24"
    >
      <GeometricBackdrop variant="emerald" parallaxY={(parallaxY - 1200) * 0.06} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-wide text-[#F8AD3C]">
              02. Rekam Jejak Sebelumnya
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

          <div className="inline-flex items-center gap-1.5 self-start rounded-full bg-white/12 p-1.5 backdrop-blur-xs">
            {(
              [
                { key: 'transaction', label: 'Transaksi' },
                { key: 'noa', label: 'NoA' },
                { key: 'visitors', label: 'Pengunjung' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setSortKey(opt.key)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sortKey === opt.key
                    ? 'bg-[#F8AD3C] text-[#002F2D]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Summary KPI Hero Strip matching reference achievement-hero */}
        <div className="mt-10 grid gap-5 overflow-hidden rounded-3xl border border-white/18 bg-white/10 p-6 backdrop-blur-md md:grid-cols-3 md:p-8">
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold text-white/75">Total Transaksi 2026</p>
            <EditableText
              value={data.totalTransactionLabel}
              onChange={(totalTransactionLabel) => onUpdate({ ...data, totalTransactionLabel })}
              editMode={editMode}
              dark
              as="p"
              className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#F8AD3C] tabular-nums sm:text-3xl"
            />
          </div>
          <div className="rounded-2xl bg-black/20 p-5">
            <p className="text-sm font-semibold text-white/75">Total Akuisisi NoA</p>
            <EditableText
              value={data.totalNoaLabel}
              onChange={(totalNoaLabel) => onUpdate({ ...data, totalNoaLabel })}
              editMode={editMode}
              dark
              as="p"
              className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-white tabular-nums"
            />
          </div>
          <div className="rounded-2xl bg-black/20 p-5">
            <p className="text-sm font-semibold text-white/75">Akumulasi 9 Kota</p>
            <EditableText
              value={data.totalVisitorsLabel}
              onChange={(totalVisitorsLabel) => onUpdate({ ...data, totalVisitorsLabel })}
              editMode={editMode}
              dark
              as="p"
              className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#5ADBD5] tabular-nums"
            />
          </div>
        </div>

        {/* Interactive Selected City Contribution Breakdown */}
        {selectedCity && (
          <div
            key={selectedCity.id}
            className="animate-panel-fade mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#F8AD3C]/40 bg-black/25 px-6 py-5 backdrop-blur-xs sm:flex-row sm:items-center"
          >
            <div>
              <p className="text-sm font-bold text-[#F8AD3C]">Sorotan Kontribusi Kota</p>
              <p className="mt-0.5 text-lg font-extrabold text-white">
                {selectedCity.city} · {selectedCity.venue} ({selectedCity.date})
              </p>
            </div>
            <div className="flex flex-wrap gap-7 text-sm tabular-nums">
              <div>
                <p className="text-white/70">Porsi Transaksi</p>
                <p className="font-display text-xl font-extrabold text-[#F8AD3C]">
                  {totals.transaction > 0
                    ? `${((selectedCity.transaction / totals.transaction) * 100).toFixed(1)}%`
                    : '—'}
                </p>
              </div>
              <div>
                <p className="text-white/70">Porsi NoA</p>
                <p className="font-display text-xl font-extrabold text-[#5ADBD5]">
                  {totals.noa > 0 ? `${((selectedCity.noa / totals.noa) * 100).toFixed(1)}%` : '—'}
                </p>
              </div>
              <div>
                <p className="text-white/70">Porsi Pengunjung</p>
                <p className="font-display text-xl font-extrabold text-white">
                  {totals.visitors > 0
                    ? `${((selectedCity.visitors / totals.visitors) * 100).toFixed(1)}%`
                    : '—'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 9 City cards with proportional progress bars */}
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sortedCities.map((item, idx) => {
            const pct = Math.max(4, Math.round((item[sortKey] / maxValue) * 100));
            const isSelected = selectedCity?.id === item.id;
            const barColor =
              sortKey === 'transaction'
                ? 'bg-gradient-to-r from-[#F8AD3C] to-[#ffd27d]'
                : sortKey === 'noa'
                ? 'bg-gradient-to-r from-[#00A39D] to-[#5ADBD5]'
                : 'bg-[#5ADBD5]';

            return (
              <InteractiveCard
                key={item.id}
                spotColor="rgba(248, 173, 60, 0.14)"
                onClick={() => setSelectedCityId(item.id)}
                className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-6 ${
                  isSelected
                    ? 'border-[#F8AD3C] bg-white/16 shadow-lg'
                    : 'border-white/15 bg-white/10 hover:border-[#F8AD3C]/50 hover:bg-white/14'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-xl font-extrabold text-white">
                      <EditableText
                        value={item.city}
                        onChange={(city) => updateCity(item.id, { city })}
                        editMode={editMode}
                        dark
                      />
                    </h3>
                    <span className="font-display text-sm font-extrabold text-[#F8AD3C] tabular-nums">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm text-white/80">
                    <EditableText
                      value={item.venue}
                      onChange={(venue) => updateCity(item.id, { venue })}
                      editMode={editMode}
                      dark
                    />
                    {!editMode && <span className="mx-1.5">·</span>}
                    <EditableText
                      value={item.date}
                      onChange={(date) => updateCity(item.id, { date })}
                      editMode={editMode}
                      dark
                    />
                  </p>
                </div>

                <div className="mt-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <EditableText
                      value={item.transactionLabel}
                      onChange={(transactionLabel) => updateCity(item.id, { transactionLabel })}
                      editMode={editMode}
                      dark
                      className="font-display text-xl font-extrabold tracking-tight text-white tabular-nums"
                    />
                  </div>

                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className={`h-full rounded-full ${barColor} transition-all duration-500 ease-out`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="mt-3.5 flex items-center justify-between text-sm font-semibold text-white/85 tabular-nums">
                    <span className="font-display">{item.noa.toLocaleString('id-ID')} NoA</span>
                    <span className="font-display">
                      {item.visitors.toLocaleString('id-ID')} Pengunjung
                    </span>
                  </div>
                </div>
              </InteractiveCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
