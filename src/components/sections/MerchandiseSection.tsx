import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { EditableText } from '../EditableText';
import { ImageSlot } from '../ImageSlot';
import { InteractiveCard } from '../InteractiveCard';
import type { DeckData, MerchItem } from '../../types/deck';

interface MerchandiseSectionProps {
  data: DeckData['gallery'];
  editMode: boolean;
  onUpdate: (next: DeckData['gallery']) => void;
  onPreview: (src: string, title: string, caption?: string) => void;
}

export const MerchandiseSection: React.FC<MerchandiseSectionProps> = ({
  data,
  editMode,
  onUpdate,
  onPreview,
}) => {
  const [activeId, setActiveId] = useState(data.merchItems[0]?.id ?? '');
  const activeMerch =
    data.merchItems.find((m) => m.id === activeId) ?? data.merchItems[0];

  const updateMerch = (id: string, patch: Partial<MerchItem>) => {
    const next = data.merchItems.map((m) => (m.id === id ? { ...m, ...patch } : m));
    onUpdate({ ...data, merchItems: next });
  };

  const addMerch = () => {
    const created: MerchItem = {
      id: `m-${Date.now()}`,
      name: 'Merchandise Baru',
      description: 'Deskripsi singkat merchandise.',
      requirement: 'Compliment with transaction',
      image: '',
    };
    onUpdate({ ...data, merchItems: [...data.merchItems, created] });
    setActiveId(created.id);
  };

  const removeMerch = (id: string) => {
    const next = data.merchItems.filter((m) => m.id !== id);
    onUpdate({ ...data, merchItems: next });
    if (activeId === id && next[0]) {
      setActiveId(next[0].id);
    }
  };

  return (
    <section id="merchandise" className="reveal-section bg-[#EEF6F6] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-wide text-[#006B66]">
              09. Souvenir & Cinderamata Resmi
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#004542] sm:text-4xl lg:text-[2.6rem]">
              <EditableText
                value={data.merchHeading}
                onChange={(merchHeading) => onUpdate({ ...data, merchHeading })}
                editMode={editMode}
                as="span"
              />
            </h2>
            <EditableText
              value={data.merchSubheading}
              onChange={(merchSubheading) => onUpdate({ ...data, merchSubheading })}
              editMode={editMode}
              multiline
              as="p"
              className="mt-3 text-base leading-relaxed text-[#526B69] sm:text-[17px]"
            />
          </div>

          {editMode && (
            <button
              type="button"
              onClick={addMerch}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#00A39D] px-4 py-2 text-sm font-bold text-white hover:bg-[#006B66] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Tambah Merchandise
            </button>
          )}
        </div>

        {/* Interactive Featured Stage */}
        {activeMerch && (
          <div
            key={activeMerch.id}
            className="animate-panel-fade mt-9 grid items-center gap-8 rounded-3xl border border-[#00A39D]/18 bg-white p-6 shadow-[0_14px_36px_rgba(0,69,66,0.10)] sm:p-8 lg:grid-cols-12"
          >
            <div className="overflow-hidden rounded-2xl border border-[#00A39D]/15 bg-[#F5F9F9] lg:col-span-6">
              <ImageSlot
                src={activeMerch.image}
                alt={activeMerch.name}
                title={activeMerch.name}
                caption={activeMerch.description}
                editMode={editMode}
                onUpload={(url) => updateMerch(activeMerch.id, { image: url })}
                onPreview={onPreview}
                aspectClass="aspect-[4/3]"
                objectFit="contain"
                fallbackIcon="image"
                fallbackLabel={activeMerch.name}
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-sm font-extrabold text-[#9A5B00]">
                <EditableText
                  value={activeMerch.requirement}
                  onChange={(requirement) => updateMerch(activeMerch.id, { requirement })}
                  editMode={editMode}
                />
              </p>
              <h3 className="mt-2 text-2xl font-extrabold text-[#004542] sm:text-3xl">
                <EditableText
                  value={activeMerch.name}
                  onChange={(name) => updateMerch(activeMerch.id, { name })}
                  editMode={editMode}
                />
              </h3>
              <EditableText
                value={activeMerch.description}
                onChange={(description) => updateMerch(activeMerch.id, { description })}
                editMode={editMode}
                multiline
                as="p"
                className="mt-3 text-base leading-relaxed text-[#526B69]"
              />

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#00A39D]/15 pt-5">
                {data.merchItems.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveId(m.id)}
                    className={`rounded-full px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      m.id === activeMerch.id
                        ? 'bg-gradient-to-br from-[#00A39D] to-[#006B66] text-white shadow-sm'
                        : 'bg-[#F5F9F9] text-[#004542] hover:bg-[#00A39D]/15'
                    }`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* All Merchandise Grid */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {data.merchItems.map((merch) => {
            const isSelected = activeMerch?.id === merch.id;
            return (
              <InteractiveCard
                key={merch.id}
                onClick={() => setActiveId(merch.id)}
                className={`bsi-card flex cursor-pointer flex-col overflow-hidden bg-white ${
                  isSelected ? 'border-[#00A39D] ring-2 ring-[#00A39D]/25' : ''
                }`}
              >
                <ImageSlot
                  src={merch.image}
                  alt={merch.name}
                  title={merch.name}
                  caption={merch.description}
                  editMode={editMode}
                  onUpload={(url) => updateMerch(merch.id, { image: url })}
                  onPreview={onPreview}
                  aspectClass="aspect-[4/3]"
                  objectFit="contain"
                  fallbackIcon="image"
                  className="bg-[#FAFDFC]"
                  fallbackLabel={merch.name}
                />

                <div className="border-t border-[#00A39D]/15 p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-lg font-extrabold text-[#004542]">
                      <EditableText
                        value={merch.name}
                        onChange={(name) => updateMerch(merch.id, { name })}
                        editMode={editMode}
                      />
                    </h4>
                    {editMode && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeMerch(merch.id);
                        }}
                        className="shrink-0 text-[#D9383A] hover:opacity-80 cursor-pointer"
                        aria-label={`Hapus ${merch.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#9A5B00]">
                    <EditableText
                      value={merch.requirement}
                      onChange={(requirement) => updateMerch(merch.id, { requirement })}
                      editMode={editMode}
                    />
                  </p>
                  <EditableText
                    value={merch.description}
                    onChange={(description) => updateMerch(merch.id, { description })}
                    editMode={editMode}
                    multiline
                    as="p"
                    className="mt-2 text-[15px] leading-relaxed text-[#526B69]"
                  />
                </div>
              </InteractiveCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
