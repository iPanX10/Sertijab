import { motion } from 'framer-motion';
import { ArrowDown, Expand, Heart } from 'lucide-react';
import type { KenanganData, PhotoItem } from '../data/kenangan';

interface HeroSectionProps {
  hero: KenanganData['hero'];
  onOpenPhoto: (photo: PhotoItem) => void;
}

export function HeroSection({ hero, onOpenPhoto }: HeroSectionProps) {
  return (
    <section
      id="pembuka"
      className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-16"
    >
      {/* Cahaya latar lembut */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[38rem] -translate-x-1/2 rounded-full bg-[#EBD4BC]/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Kolom Teks Pembuka */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E7DCCD] bg-[#FFFDF9]/90 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#934B29] shadow-xs">
            <Heart className="h-3.5 w-3.5 fill-[#B5633C]/20 text-[#B5633C]" />
            <span>{hero.eyebrow}</span>
          </div>

          <h1 className="font-display text-4xl font-semibold tracking-tight text-[#2B2118] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12]">
            {hero.titlePrefix}{' '}
            <span className="relative inline-block text-[#B5633C]">
              {hero.mentorName}
              <svg
                viewBox="0 0 220 14"
                fill="none"
                className="pointer-events-none absolute -bottom-1 left-0 w-full text-[#D69F66]/70"
                aria-hidden="true"
              >
                <path
                  d="M3 10.5C58 3.2 142 2.4 217 9.5"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#6B5A4E] sm:text-lg lg:mx-0">
            {hero.subtitle}
          </p>

          <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#linimasa"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#B5633C] px-6 py-3 text-sm font-semibold text-[#FFFDF9] shadow-[0_8px_20px_-6px_rgba(181,99,60,0.55)] transition-all hover:bg-[#934B29] active:scale-[0.99] sm:w-auto"
            >
              <span>{hero.ctaLabel}</span>
              <ArrowDown className="h-4 w-4" />
            </a>
            <span className="text-xs font-medium text-[#6B5A4E] sm:px-2">
              {hero.period}
            </span>
          </div>
        </motion.div>

        {/* Kolom Satu Foto Utama dalam Bingkai Hangat */}
        <motion.div
          initial={{ opacity: 0, y: 24, rotate: -1 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:order-2 lg:col-span-5 lg:max-w-none"
        >
          <div className="relative">
            {/* Aksen selotip kertas hangat di sudut atas */}
            <div
              className="pointer-events-none absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-2 rounded-xs bg-[#E8D5BA]/80 shadow-xs backdrop-blur-[1px]"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={() => onOpenPhoto(hero.photo)}
              className="group relative block w-full cursor-zoom-in rounded-2xl border border-[#E7DCCD] bg-[#FFFDF9] p-3 pb-5 text-left shadow-[0_18px_45px_-16px_rgba(43,33,24,0.18)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5633C] sm:p-4 sm:pb-6"
              aria-label={`Perbesar foto utama: ${hero.photo.alt}`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#F4EDE2]">
                <img
                  src={hero.photo.src}
                  alt={hero.photo.alt}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#2B2118]/70 px-2.5 py-1 text-[11px] font-medium text-[#FFFDF9] opacity-90 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                  <Expand className="h-3 w-3" />
                  <span>Perbesar</span>
                </span>
              </div>

              <div className="mt-3.5 px-1">
                <p className="font-serif-body text-sm italic leading-snug text-[#4E3F35]">
                  {hero.photo.caption}
                </p>
              </div>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
