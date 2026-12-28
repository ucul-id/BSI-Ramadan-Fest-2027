import React, { useRef, useState } from 'react';
import { Download, Upload, RotateCcw, Pencil, Check, Menu, X } from 'lucide-react';
import type { SlideId } from '../types/deck';

interface NavbarProps {
  brandTitle: string;
  progress: number;
  editMode: boolean;
  onToggleEditMode: () => void;
  activeSlide: SlideId;
  onNavigate: (id: SlideId) => void;
  onExport: () => void;
  onImportFile: (file: File) => void;
  onReset: () => void;
  lastSavedText: string;
}

const PRIMARY_NAV: { id: SlideId; label: string }[] = [
  { id: 'strategi', label: 'Strategi' },
  { id: 'capaian', label: 'Capaian' },
  { id: 'pilar', label: 'Program' },
  { id: 'rundown', label: 'Jadwal' },
  { id: 'routing', label: 'Venue' },
];

export const Navbar: React.FC<NavbarProps> = ({
  brandTitle,
  progress,
  editMode,
  onToggleEditMode,
  activeSlide,
  onNavigate,
  onExport,
  onImportFile,
  onReset,
  lastSavedText,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleImportChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onImportFile(file);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#00A39D]/18 bg-white/88 backdrop-blur-md">
      {/* Top scroll/slide progress bar */}
      <div className="h-[4px] w-full bg-[#00A39D]/15">
        <div
          className="h-full origin-left bg-gradient-to-r from-[#00A39D] to-[#F8AD3C] transition-transform duration-150"
          style={{ transform: `scaleX(${Math.max(0.02, Math.min(1, progress))})` }}
        />
      </div>

      {/* Strict 3-zone top bar */}
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[68px] sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark (single clean text element) */}
        <button
          type="button"
          onClick={() => {
            onNavigate('hero');
            setMobileMenuOpen(false);
          }}
          className="font-display text-lg font-extrabold tracking-tight text-[#004542] transition-colors hover:text-[#00A39D] whitespace-nowrap shrink-0 cursor-pointer sm:text-xl"
        >
          {brandTitle}
        </button>

        {/* Zone 2: 5 concise single-line text links */}
        <nav className="hidden md:flex items-center gap-7 text-[15px] font-semibold text-[#526B69]" aria-label="Navigasi Utama">
          {PRIMARY_NAV.map((item) => {
            const isActive = activeSlide === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#006B66] font-bold'
                    : 'text-[#526B69] hover:text-[#00A39D]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#00A39D] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleEditMode}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              editMode
                ? 'bg-[#F8AD3C] text-[#002F2D] shadow-sm hover:bg-[#e59c2d]'
                : 'bg-gradient-to-br from-[#00A39D] to-[#006B66] text-white shadow-[0_6px_18px_rgba(0,163,157,0.25)] hover:shadow-[0_10px_24px_rgba(0,163,157,0.34)]'
            }`}
          >
            {editMode ? <Check className="h-4 w-4" /> : <Pencil className="h-4 w-4" />}
            {editMode ? 'Selesai Edit' : 'Edit & Foto'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-[#00A39D]/20 text-[#004542] hover:bg-[#00A39D]/10 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#00A39D]/15 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-wrap gap-2">
            {PRIMARY_NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap ${
                  activeSlide === item.id
                    ? 'bg-[#004542] text-white'
                    : 'text-[#2A4A48] hover:bg-[#00A39D]/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Contextual CMS Editor Toolbar — visible only when Edit Mode is active */}
      {editMode && (
        <div className="border-t border-[#F8AD3C]/40 bg-[#FFF3DC]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <div className="text-sm text-[#5C3D00]">
              <span className="font-bold">Mode Editor & Upload Foto aktif</span>
              <span className="mx-2 text-[#5C3D00]/40">·</span>
              <span>Klik teks atau tombol Ganti Foto untuk memperbarui konten ({lastSavedText}).</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onExport}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#004542]/20 bg-white px-4 py-1.5 text-sm font-semibold text-[#004542] transition-colors hover:border-[#00A39D] hover:text-[#00A39D] whitespace-nowrap cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Export Data (.json)
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#004542]/20 bg-white px-4 py-1.5 text-sm font-semibold text-[#004542] transition-colors hover:border-[#00A39D] hover:text-[#00A39D] whitespace-nowrap cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                Import Data (.json)
              </button>
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D9383A]/30 bg-white px-4 py-1.5 text-sm font-semibold text-[#D9383A] transition-colors hover:bg-[#D9383A] hover:text-white whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Reset Default
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportChange}
                className="hidden"
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
