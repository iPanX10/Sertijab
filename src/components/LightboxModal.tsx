import { useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PhotoItem } from '../data/kenangan';

interface LightboxModalProps {
  photo: PhotoItem | null;
  photos: PhotoItem[];
  onClose: () => void;
  onSelectPhoto: (photo: PhotoItem) => void;
}

export function LightboxModal({
  photo,
  photos,
  onClose,
  onSelectPhoto,
}: LightboxModalProps) {
  const currentIndex = photo
    ? photos.findIndex((item) => item.id === photo.id && item.src === photo.src)
    : -1;
  const hasMultiple = photos.length > 1 && currentIndex !== -1;

  const handlePrev = useCallback(() => {
    if (!hasMultiple) return;
    const prevIdx = (currentIndex - 1 + photos.length) % photos.length;
    onSelectPhoto(photos[prevIdx]);
  }, [hasMultiple, currentIndex, photos, onSelectPhoto]);

  const handleNext = useCallback(() => {
    if (!hasMultiple) return;
    const nextIdx = (currentIndex + 1) % photos.length;
    onSelectPhoto(photos[nextIdx]);
  }, [hasMultiple, currentIndex, photos, onSelectPhoto]);

  useEffect(() => {
    if (!photo) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') handlePrev();
      if (event.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [photo, onClose, handlePrev, handleNext]);

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1612]/90 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Tampilan foto diperbesar: ${photo.alt}`}
        >
          {/* Tombol Tutup */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDF9]/15 text-[#FFFDF9] ring-1 ring-[#FFFDF9]/25 transition-colors hover:bg-[#FFFDF9]/25 focus-visible:outline-2 focus-visible:outline-[#FFFDF9]"
            aria-label="Tutup tampilan foto"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Navigasi Sebelumnya (Desktop) */}
          {hasMultiple && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-3 z-20 hidden h-11 w-11 items-center justify-center rounded-full bg-[#FFFDF9]/15 text-[#FFFDF9] ring-1 ring-[#FFFDF9]/25 transition-colors hover:bg-[#FFFDF9]/25 sm:inline-flex md:left-6"
              aria-label="Foto sebelumnya"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          {/* Kartu Bingkai Foto Diperbesar */}
          <motion.div
            key={photo.id + photo.src}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#E7DCCD]/30 bg-[#FFFDF9] p-3 shadow-2xl sm:p-4"
          >
            <div className="flex max-h-[68vh] items-center justify-center overflow-hidden rounded-xl bg-[#EFE6D8]">
              <img
                src={photo.src}
                alt={photo.alt}
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="mt-3 flex flex-col gap-2 px-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-serif-body text-sm font-medium text-[#2B2118] sm:text-base">
                  {photo.caption}
                </p>
                {photo.date && (
                  <p className="mt-0.5 text-xs text-[#6B5A4E]">{photo.date}</p>
                )}
              </div>

              {hasMultiple && (
                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span className="text-xs font-medium text-[#6B5A4E]">
                    {currentIndex + 1} / {photos.length}
                  </span>
                  <div className="flex items-center gap-1.5 sm:hidden">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E7DCCD] bg-[#F4EDE2] text-[#2B2118]"
                      aria-label="Foto sebelumnya"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E7DCCD] bg-[#F4EDE2] text-[#2B2118]"
                      aria-label="Foto berikutnya"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Navigasi Berikutnya (Desktop) */}
          {hasMultiple && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-3 z-20 hidden h-11 w-11 items-center justify-center rounded-full bg-[#FFFDF9]/15 text-[#FFFDF9] ring-1 ring-[#FFFDF9]/25 transition-colors hover:bg-[#FFFDF9]/25 sm:inline-flex md:right-6"
              aria-label="Foto berikutnya"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
