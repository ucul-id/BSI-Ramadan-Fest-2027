import React, { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { EditableText } from '../EditableText';
import { ImageSlot } from '../ImageSlot';
import { InteractiveCard } from '../InteractiveCard';
import type { DeckData, GalleryItem } from '../../types/deck';

interface GallerySectionProps {
  data: DeckData['gallery'];
  editMode: boolean;
  onUpdate: (next: DeckData['gallery']) => void;
  onPreview: (src: string, title: string, caption?: string) => void;
}

type GalleryFilter = 'all' | 'gate-stage' | 'booth' | 'layout';

export const GallerySection: React.FC<GallerySectionProps> = ({
  data,
  editMode,
  onUpdate,
  onPreview,
}) => {
  const [filter, setFilter] = useState<GalleryFilter>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return data.items;
    return data.items.filter((g) => g.category === filter);
  }, [data.items, filter]);

  const updateItem = (id: string, patch: Partial<GalleryItem>) => {
    const next = data.items.map((g) => (g.id === id ? { ...g, ...patch } : g));
    onUpdate({ ...data, items: next });
  };

  const addGalleryItem = () => {
    const cat: GalleryItem['category'] = filter === 'all' ? 'booth' : filter;
    const labelMap: Record<GalleryItem['category'], string> = {
      'gate-stage': 'Gate & Stage',
      booth: 'Booth BSI',
      layout: 'Layout 3D',
    };
    onUpdate({
      ...data,
      items: [
        ...data.items,
        {
          id: `g-${Date.now()}`,
          title: 'Visual 3D Baru',
          category: cat,
          categoryLabel: labelMap[cat],
          description: 'Keterangan desain 3D atau layout venue.',
          image: '',
        },
      ],
    });
  };

  const removeGalleryItem = (id: string) => {
    onUpdate({ ...data, items: data.items.filter((g) => g.id !== id) });
  };

  return (
    <section id="galeri" className="reveal-section bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
          <div className="max-w-2xl xl:max-w-xl">
            <p className="text-sm font-bold tracking-wide text-[#006B66]">
              08. Desain 2D & Arsitektur 3D Venue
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
                { id: 'all', label: `Semua (${data.items.length})` },
                { id: 'gate-stage', label: 'Gate & Stage' },
                { id: 'booth', label: 'Booth BSI' },
                { id: 'layout', label: 'Layout 3D' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === opt.id
                    ? 'bg-gradient-to-br from-[#00A39D] to-[#006B66] text-white shadow-xs'
                    : 'text-[#2A4A48] hover:text-[#004542]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Key Visual Per Kota Banner (Slide 43) */}
        <div className="bsi-card mt-9 overflow-hidden bg-[#F5F9F9]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#00A39D]/15 px-6 py-4">
            <div>
              <p className="text-sm font-bold text-[#9A5B00]">Desain 2D Key Visual</p>
              <h3 className="text-xl font-extrabold text-[#004542]">
                <EditableText
                  value={data.kvPerKotaTitle}
                  onChange={(kvPerKotaTitle) => onUpdate({ ...data, kvPerKotaTitle })}
                  editMode={editMode}
                />
              </h3>
            </div>
            <p className="text-sm font-medium text-[#526B69]">Klik gambar untuk perbesar</p>
          </div>
          <ImageSlot
            src={data.kvPerKotaImage}
            alt={data.kvPerKotaTitle}
            title={data.kvPerKotaTitle}
            caption="Adaptasi desain Key Visual lokal untuk masing-masing kota pelaksanaan"
            editMode={editMode}
            onUpload={(kvPerKotaImage) => onUpdate({ ...data, kvPerKotaImage })}
            onPreview={onPreview}
            aspectClass="aspect-[21/9]"
            objectFit="contain"
            fallbackIcon="image"
            className="bg-white"
            fallbackLabel="Slot Key Visual Per Kota"
          />
        </div>

        {editMode && (
          <div className="mt-6">
            <button
              type="button"
              onClick={addGalleryItem}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#00A39D] px-4 py-2 text-sm font-bold text-white hover:bg-[#006B66] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Tambah Visual 3D
            </button>
          </div>
        )}

        {/* 3D Venue Render Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <InteractiveCard
              key={item.id}
              className="bsi-card flex flex-col overflow-hidden bg-white"
            >
              <ImageSlot
                src={item.image}
                alt={item.title}
                title={item.title}
                caption={item.description}
                editMode={editMode}
                onUpload={(url) => updateItem(item.id, { image: url })}
                onPreview={onPreview}
                aspectClass="aspect-[16/9]"
                fallbackIcon="image"
                fallbackLabel={item.title}
              />

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#006B66]">
                      {item.categoryLabel}
                    </span>
                    {editMode && (
                      <button
                        type="button"
                        onClick={() => removeGalleryItem(item.id)}
                        className="text-[#D9383A] hover:opacity-80 cursor-pointer"
                        aria-label={`Hapus ${item.title}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <h3 className="mt-1.5 text-lg font-extrabold text-[#004542]">
                    <EditableText
                      value={item.title}
                      onChange={(title) => updateItem(item.id, { title })}
                      editMode={editMode}
                    />
                  </h3>
                  <EditableText
                    value={item.description}
                    onChange={(description) => updateItem(item.id, { description })}
                    editMode={editMode}
                    multiline
                    as="p"
                    className="mt-1.5 text-[15px] leading-relaxed text-[#526B69]"
                  />
                </div>
              </div>
            </InteractiveCard>
          ))}
        </div>
      </div>
    </section>
  );
};
