import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, Expand, Heart, Sparkles, Star } from 'lucide-react';
import type { KenanganData, PhotoItem } from '../data/kenangan';

interface HeroSectionProps {
  hero: KenanganData['hero'];
  onOpenPhoto: (photo: PhotoItem) => void;
}

/** Huruf-huruf nama muncul satu per satu, memantul seperti stiker ditempel. */
function PopLetters({ text }: { text: string }) {
  return (
    <span aria-label={text} className="inline-block">
      {text.split('').map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          aria-hidden="true"
          className="inline-block"
          initial={{ y: 70, opacity: 0, rotate: index % 2 ? 9 : -9, scale: 0.6 }}
          animate={{ y: 0, opacity: 1, rotate: 0, scale: 1 }}
          transition={{
            type: 'spring',
            stiffness: 240,
            damping: 13,
            delay: 0.3 + index * 0.06,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
}

export function HeroSection({ hero, onOpenPhoto }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const photoYRaw = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const textYRaw = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const blobYRaw = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const smooth = { stiffness: 70, damping: 24, mass: 0.7 };
  const photoY = useSpring(photoYRaw, smooth);
  const textY = useSpring(textYRaw, smooth);
  const blobY = useSpring(blobYRaw, smooth);

  return (
    <section
      ref={sectionRef}
      id="pembuka"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pt-28 pb-20 sm:px-6"
    >
      {/* Bentuk organik pastel di latar */}
      <motion.div
        style={{ y: blobY }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="blob absolute -top-24 -left-24 h-[26rem] w-[26rem] bg-[#E4ECDD]" />
        <div
          className="blob absolute right-[-6rem] bottom-[-5rem] h-[24rem] w-[24rem] bg-[#F6E3A1]/55"
          style={{ animationDelay: '-6s' }}
        />
        <div
          className="blob absolute top-1/3 right-1/4 h-40 w-40 bg-[#F2C6C0]/50"
          style={{ animationDelay: '-3s' }}
        />
      </motion.div>

      <div className="relative mx-auto grid w-full max-w-5xl items-center gap-12 lg:grid-cols-12">
        {/* Teks pembuka */}
        <motion.div
          style={{ y: textY }}
          className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-sm font-medium text-[#4F6B52] shadow-sm ring-1 ring-[#D6E0CD]"
          >
            <Heart className="h-3.5 w-3.5 fill-[#F2C6C0] text-[#D98F86]" />
            {hero.eyebrow}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, x: -20, rotate: -4 }}
            animate={{ opacity: 1, x: 0, rotate: -2 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 font-hand text-4xl leading-none text-[#4F6B52] sm:text-5xl"
          >
            {hero.titlePrefix}
          </motion.p>

          <h1 className="mt-1 font-display text-6xl leading-[1.02] font-semibold tracking-tight text-[#223127] sm:text-7xl lg:text-[5.5rem]">
            <PopLetters text={hero.mentorName} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#58695B] sm:text-lg lg:mx-0"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.05 }}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
          >
            <a
              href="#linimasa"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4F6B52] px-7 py-3.5 text-sm font-semibold text-[#FAF8EF] shadow-[0_10px_24px_-8px_rgba(79,107,82,0.6)] transition-all hover:-translate-y-0.5 hover:bg-[#3C5540] active:scale-[0.98] sm:w-auto"
            >
              {hero.ctaLabel}
              <ArrowDown className="nudge-down h-4 w-4" />
            </a>
            <span className="text-sm font-medium text-[#58695B] sm:px-2">
              {hero.period}
            </span>
          </motion.div>
        </motion.div>

        {/* Tumpukan polaroid: momen yang paling diingat */}
        <motion.div
          style={{ y: photoY }}
          className="order-1 mx-auto w-full max-w-[320px] sm:max-w-[360px] lg:order-2 lg:col-span-5 lg:max-w-none"
        >
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, rotate: 0, x: 0 }}
              animate={{ opacity: 1, rotate: -9, x: -14 }}
              transition={{ type: 'spring', stiffness: 90, damping: 14, delay: 0.5 }}
              className="absolute inset-0 rounded-[2rem] bg-[#F2C6C0]"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, rotate: 0, x: 0 }}
              animate={{ opacity: 1, rotate: 7, x: 14 }}
              transition={{ type: 'spring', stiffness: 90, damping: 14, delay: 0.65 }}
              className="absolute inset-0 rounded-[2rem] bg-[#F6E3A1]"
              aria-hidden="true"
            />

            <motion.button
              type="button"
              onClick={() => onOpenPhoto(hero.photo)}
              initial={{ opacity: 0, y: 40, rotate: 4, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, rotate: -1.5, scale: 1 }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.35 }}
              className="group relative block w-full cursor-zoom-in rounded-[2rem] bg-white p-3 pb-5 text-left shadow-[0_24px_50px_-18px_rgba(34,49,39,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F6B52]"
              aria-label={`Perbesar foto utama: ${hero.photo.alt}`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.4rem] bg-[#E4ECDD]">
                <img
                  src={hero.photo.src}
                  alt={hero.photo.alt}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#223127]/70 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
                  <Expand className="h-3 w-3" />
                  Perbesar
                </span>
              </div>
              <p className="mt-3 px-2 font-hand text-2xl leading-snug text-[#3C5540]">
                {hero.photo.caption}
              </p>
            </motion.button>

            {/* Stiker melayang */}
            <span
              className="float-soft absolute -top-5 -right-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#CDE3E4] text-[#4F6B52] shadow-md"
              style={{ '--r': '8deg' } as React.CSSProperties}
              aria-hidden="true"
            >
              <Star className="h-6 w-6 fill-[#F6E3A1]" />
            </span>
            <span
              className="float-soft absolute bottom-10 -left-6 flex h-11 w-11 items-center justify-center rounded-full bg-[#F6E3A1] text-[#4F6B52] shadow-md"
              style={{ '--r': '-10deg', '--float-duration': '7s' } as React.CSSProperties}
              aria-hidden="true"
            >
              <Sparkles className="h-5 w-5" />
            </span>
            <span
              className="float-soft absolute -right-4 bottom-24 flex h-10 w-10 items-center justify-center rounded-full bg-[#F2C6C0] text-[#C66F65] shadow-md"
              style={{ '--r': '6deg', '--float-duration': '5s' } as React.CSSProperties}
              aria-hidden="true"
            >
              <Heart className="h-5 w-5 fill-current" />
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
