import { useState } from 'react';
import { motion } from 'framer-motion';
import { Expand, Pause, Play } from 'lucide-react';
import type { KenanganData, PhotoItem } from '../data/kenangan';

interface GallerySectionProps {
  gallery: KenanganData['gallery'];
  isLightboxOpen: boolean;
  onOpenPhoto: (photo: PhotoItem) => void;
}

function buildSeamlessTrack(items: PhotoItem[]): PhotoItem[] {
  if (items.length === 0) return [];
  const base: PhotoItem[] = [...items];
  while (base.length < 4) {
    base.push(...items);
  }
  return [...base, ...base];
}

const FRAME_ROTATIONS = [
  '-rotate-[1.1deg]',
  'rotate-[0.9deg]',
  '-rotate-[0.7deg]',
  'rotate-[1.2deg]',
];

function getAspectClass(aspect?: PhotoItem['aspect']): string {
  switch (aspect) {
    case 'portrait':
      return 'aspect-[4/5]';
    case 'square':
      return 'aspect-square';
    case 'landscape':
    default:
      return 'aspect-[4/3]';
  }
}

export function GallerySection({
  gallery,
  isLightboxOpen,
  onOpenPhoto,
}: GallerySectionProps) {
  const [isPaused, setIsPaused] = useState(false);

  const photos = gallery.photos;
  const midpoint = Math.ceil(photos.length / 2);
  const firstHalf = photos.slice(0, midpoint);
  const secondHalf = photos.slice(midpoint);

  const rowOne = buildSeamlessTrack(firstHalf.length > 0 ? firstHalf : photos);
  const rowTwo = buildSeamlessTrack(
    secondHalf.length > 0 ? secondHalf : [...photos].reverse(),
  );

  const effectivePaused = isPaused || isLightboxOpen;

  return (
    <section
      id="galeri"
      className="scroll-mt-0 overflow-hidden rounded-t-[2.75rem] bg-[#FAF0C8]/60 px-4 py-24 sm:px-6 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        {/* Heading + Kontrol Jeda/Putar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center justify-between gap-5 text-center md:flex-row md:items-end md:text-left"
        >
          <div className="max-w-2xl">
            <span className="font-hand text-3xl text-[#4F6B52]">
              {gallery.eyebrow}
            </span>
            <h2 className="mt-2 font-display text-4xl font-semibold leading-tight text-[#223127] sm:text-5xl">
              {gallery.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#58695B]">
              {gallery.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#D6E0CD] bg-[#FFFEF8] px-4 py-2 text-xs font-semibold text-[#223127] shadow-xs transition-colors hover:bg-[#E4ECDD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F6B52]"
            aria-pressed={isPaused}
          >
            {isPaused ? (
              <>
                <Play className="h-3.5 w-3.5 fill-[#4F6B52] text-[#4F6B52]" />
                <span>Lanjutkan Scroll</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-[#4F6B52]" />
                <span>Jeda Scroll</span>
              </>
            )}
          </button>
        </motion.div>

        {/* Bingkai Utama Showcase Galeri (Referensi Auto-Scroll Framed Showcase) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.08 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-10 rounded-[2.5rem] bg-[#E4ECDD] py-7 shadow-[0_20px_55px_-24px_rgba(34,49,39,0.16)] sm:py-10"
        >
          {/* Header kecil ala bingkai pameran */}
          <div className="mb-5 flex items-center justify-between px-5 sm:mb-7 sm:px-8">
            <div className="flex items-center gap-2 text-xs font-medium text-[#58695B]">
              <span
                className={`h-2 w-2 rounded-full ${
                  effectivePaused ? 'bg-[#9DB598]' : 'animate-pulse bg-[#4F6B52]'
                }`}
                aria-hidden="true"
              />
              <span>
                {effectivePaused
                  ? 'Galeri dijeda'
                  : 'Berjalan otomatis · Sentuh atau klik foto'}
              </span>
            </div>
            <span className="hidden text-xs font-medium text-[#58695B] sm:inline">
              {photos.length} Kenangan Terbingkai
            </span>
          </div>

          {/* Fade mask halus di tepi kiri & kanan bingkai */}
          <div
            className="pointer-events-none absolute top-14 bottom-6 left-0 z-10 w-8 bg-gradient-to-r from-[#E4ECDD] to-transparent sm:w-16"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-14 right-0 bottom-6 z-10 w-8 bg-gradient-to-l from-[#E4ECDD] to-transparent sm:w-16"
            aria-hidden="true"
          />

          <div className="marquee-wrapper space-y-6 sm:space-y-8">
            {/* Baris 1: Scroll otomatis ke kiri */}
            <div className="overflow-hidden py-2">
              <div
                className={`marquee-track-left flex w-max items-center gap-4 px-2 sm:gap-6 ${
                  effectivePaused ? 'marquee-paused' : ''
                }`}
                style={{ '--marquee-duration': '42s' } as React.CSSProperties}
              >
                {rowOne.map((photo, index) => (
                  <FramedPhotoCard
                    key={`r1-${photo.id}-${index}`}
                    photo={photo}
                    rotationClass={FRAME_ROTATIONS[index % FRAME_ROTATIONS.length]}
                    onOpenPhoto={onOpenPhoto}
                  />
                ))}
              </div>
            </div>

            {/* Baris 2: Scroll otomatis ke kanan */}
            {photos.length > 2 && (
              <div className="overflow-hidden py-2">
                <div
                  className={`marquee-track-right flex w-max items-center gap-4 px-2 sm:gap-6 ${
                    effectivePaused ? 'marquee-paused' : ''
                  }`}
                  style={{ '--marquee-duration': '48s' } as React.CSSProperties}
                >
                  {rowTwo.map((photo, index) => (
                    <FramedPhotoCard
                      key={`r2-${photo.id}-${index}`}
                      photo={photo}
                      rotationClass={
                        FRAME_ROTATIONS[(index + 2) % FRAME_ROTATIONS.length]
                      }
                      onOpenPhoto={onOpenPhoto}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <p className="mt-5 px-5 text-center text-xs text-[#58695B] sm:mt-7">
            {gallery.hint}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

interface FramedPhotoCardProps {
  photo: PhotoItem;
  rotationClass: string;
  onOpenPhoto: (photo: PhotoItem) => void;
}

function FramedPhotoCard({
  photo,
  rotationClass,
  onOpenPhoto,
}: FramedPhotoCardProps) {
  return (
    <button
      type="button"
      onClick={() => onOpenPhoto(photo)}
      className={`group relative w-[205px] shrink-0 cursor-zoom-in rounded-[1.5rem] border-0 bg-white p-2.5 pb-4 text-left shadow-[0_10px_24px_-12px_rgba(34,49,39,0.18)] transition-all duration-300 hover:z-20 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-[0_18px_35px_-14px_rgba(34,49,39,0.24)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F6B52] sm:w-[255px] sm:p-3 sm:pb-4 ${rotationClass}`}
      aria-label={`Perbesar foto galeri: ${photo.caption}`}
    >
      <span
        className="absolute -top-2 left-1/2 h-4 w-14 -translate-x-1/2 -rotate-2 rounded-xs bg-[#F6E3A1]/90"
        aria-hidden="true"
      />
      <div
        className={`relative w-full overflow-hidden rounded-[1.1rem] bg-[#E4ECDD] ${getAspectClass(
          photo.aspect,
        )}`}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute right-2.5 bottom-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#223127]/68 text-[#FFFEF8] opacity-85 transition-transform group-hover:scale-110 group-hover:opacity-100">
          <Expand className="h-3.5 w-3.5" />
        </span>
      </div>

      <div className="mt-2.5 px-1">
        <p className="line-clamp-2 font-serif-body text-xs leading-snug text-[#2F3F33] sm:text-sm">
          {photo.caption}
        </p>
        {photo.date && (
          <p className="mt-1 text-[11px] font-medium text-[#6B7D6E]">
            {photo.date}
          </p>
        )}
      </div>
    </button>
  );
}
