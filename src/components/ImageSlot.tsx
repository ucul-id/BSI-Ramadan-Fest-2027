import React, { useEffect, useRef, useState } from 'react';
import { ImagePlus, Maximize2, Building2, Trash2, User, Image as ImageIcon } from 'lucide-react';
import { readImageFileAsDataUrl } from '../lib/storage';

interface ImageSlotProps {
  src: string;
  alt: string;
  title: string;
  caption?: string;
  editMode: boolean;
  onUpload: (dataUrl: string) => void;
  onPreview: (src: string, title: string, caption?: string) => void;
  aspectClass?: string;
  objectFit?: 'cover' | 'contain';
  objectPosition?: string;
  fallbackLabel?: string;
  darkSurface?: boolean;
  fallbackIcon?: 'building' | 'user' | 'image';
  className?: string;
}

export const ImageSlot: React.FC<ImageSlotProps> = ({
  src,
  alt,
  title,
  caption,
  editMode,
  onUpload,
  onPreview,
  aspectClass = 'aspect-[16/10]',
  objectFit = 'cover',
  objectPosition = 'object-center',
  fallbackLabel,
  darkSurface = false,
  fallbackIcon = 'building',
  className = '',
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [imgError, setImgError] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [src]);

  const hasValidImage = Boolean(src) && !imgError;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const dataUrl = await readImageFileAsDataUrl(file);
      setImgError(false);
      onUpload(dataUrl);
    } finally {
      setIsUploading(false);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  };

  return (
    <div
      className={`group relative overflow-hidden ${aspectClass} ${
        darkSurface ? 'bg-[#003432]' : 'bg-[#EAF3F2]'
      } ${className}`}
    >
      {hasValidImage ? (
        <button
          type="button"
          onClick={() => onPreview(src, title, caption)}
          className="block h-full w-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A39D]"
          aria-label={`Perbesar gambar ${title}`}
        >
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`h-full w-full ${
              objectFit === 'contain' ? 'object-contain p-2' : 'object-cover'
            } ${objectPosition} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
          />
        </button>
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center ${
            darkSurface
              ? 'bg-gradient-to-br from-[#004542] to-[#002F2D] text-white/80'
              : 'bg-gradient-to-br from-[#E6F4F3] to-[#F2F7F6] text-[#004542]/70'
          }`}
        >
          {fallbackIcon === 'user' ? (
            <User className="h-8 w-8 opacity-55" />
          ) : fallbackIcon === 'image' ? (
            <ImageIcon className="h-8 w-8 opacity-55" />
          ) : (
            <Building2 className="h-7 w-7 opacity-60" />
          )}
          <p className="text-sm font-semibold leading-snug">
            {fallbackLabel || title}
          </p>
          {editMode && (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[#00A39D] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#006B66] whitespace-nowrap"
            >
              <ImagePlus className="h-4 w-4" />
              Unggah Foto
            </button>
          )}
        </div>
      )}

      {/* Subtle zoom hint on hover when not in edit mode */}
      {hasValidImage && !editMode && (
        <div className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#004542]/75 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <Maximize2 className="h-4 w-4" />
        </div>
      )}

      {/* Edit mode upload controls */}
      {editMode && hasValidImage && (
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-gradient-to-t from-[#002F2D]/90 via-[#002F2D]/60 to-transparent p-3">
          <button
            type="button"
            disabled={isUploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F8AD3C] px-4 py-2 text-sm font-bold text-[#002F2D] shadow-sm transition-colors hover:bg-[#e59b2d] whitespace-nowrap cursor-pointer"
          >
            <ImagePlus className="h-4 w-4" />
            {isUploading ? 'Memproses...' : 'Ganti Foto'}
          </button>
          <button
            type="button"
            onClick={() => {
              setImgError(false);
              onUpload('');
            }}
            className="inline-flex items-center justify-center rounded-full bg-[#D9383A] p-2 text-white transition-colors hover:bg-[#b82d2f] cursor-pointer"
            title="Hapus foto"
            aria-label="Hapus foto"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-label={`Unggah gambar untuk ${title}`}
      />
    </div>
  );
};
