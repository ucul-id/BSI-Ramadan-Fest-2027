import React, { useMemo, useState } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import { EditableText } from '../EditableText';
import { ImageSlot } from '../ImageSlot';
import { InteractiveCard } from '../InteractiveCard';
import type { DeckData, TalentItem } from '../../types/deck';

interface TalentSectionProps {
  data: DeckData['talents'];
  editMode: boolean;
  onUpdate: (next: DeckData['talents']) => void;
  onPreview: (src: string, title: string, caption?: string) => void;
}

type TalentFilter = 'all' | 'musisi' | 'ustadz';

export const TalentSection: React.FC<TalentSectionProps> = ({
  data,
  editMode,
  onUpdate,
  onPreview,
}) => {
  const [filter, setFilter] = useState<TalentFilter>('all');
  const [query, setQuery] = useState('');
  const [activeSegIdx, setActiveSegIdx] = useState(0);

  const musisiCount = useMemo(
    () => data.items.filter((t) => t.category === 'musisi').length,
    [data.items]
  );
  const ustadzCount = useMemo(
    () => data.items.filter((t) => t.category === 'ustadz').length,
    [data.items]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.items.filter((t) => {
      const matchCat = filter === 'all' || t.category === filter;
      const matchQuery = !q || t.name.toLowerCase().includes(q) || t.role.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [data.items, filter, query]);

  const updateTalent = (id: string, patch: Partial<TalentItem>) => {
    const next = data.items.map((t) => (t.id === id ? { ...t, ...patch } : t));
    onUpdate({ ...data, items: next });
  };

  const addTalent = (category: 'musisi' | 'ustadz') => {
    onUpdate({
      ...data,
      items: [
        ...data.items,
        {
          id: `t-${Date.now()}`,
          name: category === 'musisi' ? 'Musisi Baru' : 'Ustadz Baru',
          category,
          role: category === 'musisi' ? 'Band Nasional' : 'Ustadz Nasional',
          image: '',
        },
      ],
    });
  };

  const removeTalent = (id: string) => {
    onUpdate({
      ...data,
      items: data.items.filter((t) => t.id !== id),
    });
  };

  const updateSegment = (
    idx: number,
    patch: Partial<DeckData['talents']['segments'][number]>
  ) => {
    const next = data.segments.map((s, i) => (i === idx ? { ...s, ...patch } : s));
    onUpdate({ ...data, segments: next });
  };

  return (
    <section id="talent" className="reveal-section bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold tracking-wide text-[#006B66]">
            05. Pengisi Acara, Media & Audiens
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

        {/* Aligned Search & Filter Toolbar */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526B69]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari talent..."
              aria-label="Cari nama talent"
              className="h-11 w-full rounded-full border border-[#00A39D]/25 bg-[#F5F9F9] pl-10 pr-4 text-sm font-medium text-[#004542] placeholder-[#526B69] focus:border-[#00A39D] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 self-start rounded-2xl bg-[#EAF3F2] p-1 sm:self-auto sm:flex-nowrap sm:rounded-full">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`rounded-full px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#F8AD3C] text-[#002F2D] shadow-xs'
                  : 'text-[#2A4A48] hover:text-[#004542]'
              }`}
            >
              Semua ({data.items.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('musisi')}
              className={`rounded-full px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'musisi'
                  ? 'bg-[#F8AD3C] text-[#002F2D] shadow-xs'
                  : 'text-[#2A4A48] hover:text-[#004542]'
              }`}
            >
              Musisi ({musisiCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('ustadz')}
              className={`rounded-full px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'ustadz'
                  ? 'bg-[#F8AD3C] text-[#002F2D] shadow-xs'
                  : 'text-[#2A4A48] hover:text-[#004542]'
              }`}
            >
              Ustadz ({ustadzCount})
            </button>
          </div>
        </div>

        {editMode && (
          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => addTalent('musisi')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#00A39D] px-4 py-2 text-sm font-bold text-white hover:bg-[#006B66] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Tambah Musisi
            </button>
            <button
              type="button"
              onClick={() => addTalent('ustadz')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#004542] px-4 py-2 text-sm font-bold text-white hover:bg-[#002F2D] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Tambah Ustadz
            </button>
          </div>
        )}

        {/* Talent Grid */}
        {filtered.length === 0 ? (
          <div className="bsi-card mt-8 bg-[#F5F9F9] p-8 text-center text-base text-[#526B69]">
            Tidak ada talent yang cocok dengan pencarian &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {filtered.map((talent) => (
              <InteractiveCard
                key={talent.id}
                className="bsi-card flex flex-col overflow-hidden bg-white"
              >
                <ImageSlot
                  src={talent.image}
                  alt={talent.name}
                  title={talent.name}
                  caption={talent.role}
                  editMode={editMode}
                  onUpload={(url) => updateTalent(talent.id, { image: url })}
                  onPreview={onPreview}
                  aspectClass="aspect-[4/4]"
                  objectFit="cover"
                  objectPosition="object-top"
                  fallbackIcon="user"
                  fallbackLabel={talent.name}
                />

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <h3 className="text-[15px] font-extrabold leading-snug text-[#004542]">
                        <EditableText
                          value={talent.name}
                          onChange={(name) => updateTalent(talent.id, { name })}
                          editMode={editMode}
                        />
                      </h3>
                      {editMode && (
                        <button
                          type="button"
                          onClick={() => removeTalent(talent.id)}
                          className="shrink-0 text-[#D9383A] hover:opacity-80 cursor-pointer"
                          aria-label={`Hapus ${talent.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#526B69]">
                      <EditableText
                        value={talent.role}
                        onChange={(role) => updateTalent(talent.id, { role })}
                        editMode={editMode}
                      />
                    </p>
                  </div>
                </div>
              </InteractiveCard>
            ))}
          </div>
        )}

        {/* Homeless Media & KOL Collaboration (Slide 19) */}
        <div className="bsi-card mt-14 grid items-center gap-8 bg-[#F5F9F9] p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-bold text-[#9A5B00]">Strategi Media & Amplifikasi</p>
            <h3 className="mt-2 text-2xl font-extrabold text-[#004542] sm:text-3xl">
              <EditableText
                value={data.homelessMedia.title}
                onChange={(title) =>
                  onUpdate({ ...data, homelessMedia: { ...data.homelessMedia, title } })
                }
                editMode={editMode}
              />
            </h3>
            <EditableText
              value={data.homelessMedia.description}
              onChange={(description) =>
                onUpdate({ ...data, homelessMedia: { ...data.homelessMedia, description } })
              }
              editMode={editMode}
              multiline
              as="p"
              className="mt-3 text-[15px] leading-relaxed text-[#526B69] sm:text-base"
            />
            <p className="mt-4 inline-block border-t border-[#00A39D]/25 pt-3 text-[15px] font-bold text-[#006B66]">
              <EditableText
                value={data.homelessMedia.keyMessage}
                onChange={(keyMessage) =>
                  onUpdate({ ...data, homelessMedia: { ...data.homelessMedia, keyMessage } })
                }
                editMode={editMode}
              />
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#00A39D]/18 bg-white lg:col-span-6">
            <ImageSlot
              src={data.homelessMedia.image}
              alt={data.homelessMedia.title}
              title={data.homelessMedia.title}
              caption={data.homelessMedia.keyMessage}
              editMode={editMode}
              onUpload={(image) =>
                onUpdate({ ...data, homelessMedia: { ...data.homelessMedia, image } })
              }
              onPreview={onPreview}
              aspectClass="aspect-[16/11]"
              objectFit="contain"
              fallbackIcon="image"
              fallbackLabel="Slot Ilustrasi Homeless Media & KOL"
            />
          </div>
        </div>

        {/* Interactive Segment Target Grid (Slide 20) */}
        <div className="mt-14 border-t border-[#00A39D]/15 pt-12">
          <h3 className="text-2xl font-extrabold text-[#004542]">Segment Target (4 Audiens Utama)</h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.segments.map((seg, idx) => {
              const selected = activeSegIdx === idx;
              return (
                <InteractiveCard
                  key={seg.id}
                  onClick={() => setActiveSegIdx(idx)}
                  className={`bsi-card cursor-pointer p-6 ${
                    selected
                      ? 'border-[#00A39D] bg-gradient-to-br from-[#004542] to-[#006B66] text-white'
                      : 'bg-white text-[#004542] hover:border-[#F8AD3C]'
                  }`}
                >
                  <span
                    className={`font-display text-sm font-extrabold tabular-nums ${
                      selected ? 'text-[#F8AD3C]' : 'text-[#006B66]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <EditableText
                    value={seg.title}
                    onChange={(title) => updateSegment(idx, { title })}
                    editMode={editMode}
                    dark={selected}
                    as="h4"
                    className={`mt-2 text-lg font-extrabold ${selected ? 'text-white' : 'text-[#004542]'}`}
                  />
                  <EditableText
                    value={seg.description}
                    onChange={(description) => updateSegment(idx, { description })}
                    editMode={editMode}
                    dark={selected}
                    multiline
                    as="p"
                    className={`mt-2 text-[15px] leading-relaxed ${
                      selected ? 'text-white/90' : 'text-[#526B69]'
                    }`}
                  />
                </InteractiveCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
