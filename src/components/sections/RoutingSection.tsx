import React, { useMemo, useState } from 'react';
import { Calendar, MapPin, Plus, Search, Trash2 } from 'lucide-react';
import { EditableText } from '../EditableText';
import { ImageSlot } from '../ImageSlot';
import { InteractiveCard } from '../InteractiveCard';
import type { DeckData, RoutingCity } from '../../types/deck';

interface RoutingSectionProps {
  data: DeckData['routing'];
  editMode: boolean;
  onUpdate: (next: DeckData['routing']) => void;
  onPreview: (src: string, title: string, caption?: string) => void;
}

type WeekFilter = 'all' | 1 | 2 | 3;

export const RoutingSection: React.FC<RoutingSectionProps> = ({
  data,
  editMode,
  onUpdate,
  onPreview,
}) => {
  const [weekFilter, setWeekFilter] = useState<WeekFilter>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.cities.filter((c) => {
      const matchWeek = weekFilter === 'all' || c.week === weekFilter;
      const matchQuery = !q || c.city.toLowerCase().includes(q) || c.venue.toLowerCase().includes(q);
      return matchWeek && matchQuery;
    });
  }, [data.cities, weekFilter, query]);

  const updateCity = (id: string, patch: Partial<RoutingCity>) => {
    const next = data.cities.map((c) => (c.id === id ? { ...c, ...patch } : c));
    onUpdate({ ...data, cities: next });
  };

  const addCity = () => {
    const wk = weekFilter === 'all' ? 1 : weekFilter;
    const rangeMap: Record<1 | 2 | 3, string> = {
      1: '11–14 Feb 2027',
      2: '18–21 Feb 2027',
      3: '25–28 Feb 2027',
    };
    onUpdate({
      ...data,
      cities: [
        ...data.cities,
        {
          id: `r-${Date.now()}`,
          week: wk,
          dateRange: rangeMap[wk],
          city: 'Kota Baru',
          venue: 'Nama Mal / Venue',
          status: `Week ${wk}`,
          image: '',
        },
      ],
    });
  };

  const removeCity = (id: string) => {
    onUpdate({ ...data, cities: data.cities.filter((c) => c.id !== id) });
  };

  return (
    <section id="routing" className="reveal-section bg-[#F5F9F9] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold tracking-wide text-[#006B66]">
            07. Peta Pelaksanaan Nasional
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
            <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
            <EditableText
              value={data.ramadanNote}
              onChange={(ramadanNote) => onUpdate({ ...data, ramadanNote })}
              editMode={editMode}
            />
          </p>
        </div>

        {/* Aligned Search & Week Filter Toolbar */}
        <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526B69]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari kota / mal..."
              aria-label="Cari kota atau venue"
              className="h-11 w-full rounded-full border border-[#00A39D]/25 bg-white pl-10 pr-4 text-sm font-medium text-[#004542] placeholder-[#526B69] focus:border-[#00A39D] focus:outline-none"
            />
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 self-start rounded-2xl bg-[#E4F0EF] p-1 md:flex-nowrap md:rounded-full lg:self-auto">
            {(
              [
                { id: 'all', label: `Semua (${data.cities.length})` },
                { id: 1, label: 'Week 1 · 11–14 Feb' },
                { id: 2, label: 'Week 2 · 18–21 Feb' },
                { id: 3, label: 'Week 3 · 25–28 Feb' },
              ] as const
            ).map((tab) => (
              <button
                key={String(tab.id)}
                type="button"
                onClick={() => setWeekFilter(tab.id)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  weekFilter === tab.id
                    ? 'bg-[#F8AD3C] text-[#002F2D] shadow-xs'
                    : 'text-[#2A4A48] hover:text-[#004542]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {editMode && (
          <div className="mt-5">
            <button
              type="button"
              onClick={addCity}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#00A39D] px-4 py-2 text-sm font-bold text-white hover:bg-[#006B66] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Tambah Venue Kota
            </button>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="bsi-card mt-8 bg-white p-8 text-center text-base text-[#526B69]">
            Tidak ada kota atau venue yang cocok dengan pencarian &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((item) => (
              <InteractiveCard
                key={item.id}
                className="bsi-card flex flex-col overflow-hidden bg-white"
              >
                <ImageSlot
                  src={item.image}
                  alt={`${item.city} — ${item.venue}`}
                  title={`${item.city} · ${item.venue}`}
                  caption={`Week ${item.week} · ${item.dateRange}`}
                  editMode={editMode}
                  onUpload={(url) => updateCity(item.id, { image: url })}
                  onPreview={onPreview}
                  aspectClass="aspect-[16/10]"
                  fallbackLabel={`${item.city} — ${item.venue}`}
                />

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-sm font-bold text-[#526B69]">
                      <span className="text-[#006B66]">Week {item.week}</span>
                      <span aria-hidden="true">·</span>
                      <EditableText
                        value={item.dateRange}
                        onChange={(dateRange) => updateCity(item.id, { dateRange })}
                        editMode={editMode}
                        className="font-display tabular-nums text-right"
                      />
                    </div>

                    <div className="mt-2 flex items-start justify-between gap-2">
                      <h3 className="text-xl font-extrabold text-[#004542]">
                        <EditableText
                          value={item.city}
                          onChange={(city) => updateCity(item.id, { city })}
                          editMode={editMode}
                        />
                      </h3>
                      {editMode && (
                        <button
                          type="button"
                          onClick={() => removeCity(item.id)}
                          className="shrink-0 text-[#D9383A] hover:opacity-80 cursor-pointer"
                          aria-label={`Hapus ${item.city}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    <div className="mt-1.5 flex items-center gap-1.5 text-[15px] font-medium text-[#526B69]">
                      <MapPin className="h-4 w-4 shrink-0 text-[#9A5B00]" aria-hidden="true" />
                      <EditableText
                        value={item.venue}
                        onChange={(venue) => updateCity(item.id, { venue })}
                        editMode={editMode}
                      />
                    </div>
                  </div>
                </div>
              </InteractiveCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
