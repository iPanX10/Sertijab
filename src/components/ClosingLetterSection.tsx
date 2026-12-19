import { motion, type Variants } from 'framer-motion';
import { ArrowUp, Heart } from 'lucide-react';
import type { KenanganData } from '../data/kenangan';

interface ClosingLetterSectionProps {
  letter: KenanganData['letter'];
  footerNote: string;
}

const paragraphVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export function ClosingLetterSection({
  letter,
  footerNote,
}: ClosingLetterSectionProps) {
  return (
    <section
      id="surat"
      className="relative scroll-mt-0 overflow-hidden bg-[#DCE8D5] px-4 pt-24 pb-14 sm:px-6 sm:pt-32"
    >
      <div
        className="blob pointer-events-none absolute -top-20 -right-20 h-72 w-72 bg-[#F6E3A1]/50"
        aria-hidden="true"
      />
      <div
        className="blob pointer-events-none absolute bottom-10 -left-24 h-72 w-72 bg-[#F2C6C0]/45"
        style={{ animationDelay: '-7s' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="font-hand text-3xl text-[#3C5540]">{letter.eyebrow}</p>
          <h2 className="mt-2 font-display text-4xl leading-tight font-semibold text-[#223127] sm:text-5xl">
            {letter.title}
          </h2>
        </motion.div>

        {/* Amplop yang terbuka, lalu suratnya naik */}
        <div className="relative mt-14">
          <motion.div
            initial={{ scaleY: 1 }}
            whileInView={{ scaleY: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              transformOrigin: 'top',
            }}
            className="absolute inset-x-0 top-0 z-20 h-28 bg-[#4F6B52] sm:h-36"
            aria-hidden="true"
          />

          <motion.article
            initial={{ opacity: 0, y: 60, rotate: -1.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ type: 'spring', stiffness: 60, damping: 18, delay: 0.5 }}
            className="relative rounded-[2rem] bg-[#FFFEF8] p-7 shadow-[0_28px_60px_-26px_rgba(34,49,39,0.5)] sm:p-12"
          >
            {/* Selotip */}
            <span
              className="absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 -rotate-2 rounded-sm bg-[#F6E3A1]/90"
              aria-hidden="true"
            />

            <p className="font-hand text-2xl text-[#4F6B52]">{letter.dateLabel}</p>

            <p className="mt-4 font-display text-2xl font-semibold text-[#223127] sm:text-3xl">
              {letter.salutation}
            </p>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.1 }}
              transition={{ staggerChildren: 0.18, delayChildren: 0.7 }}
              className="mt-6 space-y-4 font-serif-body text-base leading-[1.85] text-[#2F3F33] sm:text-[17px]"
            >
              {letter.paragraphs.map((paragraph, index) => (
                <motion.p key={index} variants={paragraphVariants}>
                  {paragraph}
                </motion.p>
              ))}
            </motion.div>

            <p className="mt-7 rounded-2xl bg-[#E4ECDD] px-5 py-4 font-serif-body text-[15px] leading-relaxed text-[#2F3F33] italic sm:text-base">
              {letter.closingWish}
            </p>

            <div className="mt-9 flex items-end justify-between gap-4 border-t border-dashed border-[#C9D6C0] pt-6">
              <div>
                <p className="text-sm text-[#58695B]">{letter.signature.closing}</p>
                <p className="mt-1.5 font-hand text-4xl leading-none text-[#3C5540]">
                  {letter.signature.name}
                </p>
                <p className="mt-1 text-xs font-medium text-[#58695B]">
                  {letter.signature.role}
                </p>
              </div>
              <motion.span
                initial={{ scale: 0, rotate: -30 }}
                whileInView={{ scale: 1, rotate: 8 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ type: 'spring', stiffness: 200, damping: 10, delay: 1.6 }}
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F2C6C0] text-[#C66F65]"
                aria-hidden="true"
              >
                <Heart className="h-6 w-6 fill-current" />
              </motion.span>
            </div>
          </motion.article>
        </div>

        <footer className="mt-14 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-sm leading-relaxed text-[#3C5540]">{footerNote}</p>
          <a
            href="#pembuka"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FAF8EF] px-5 py-2.5 text-sm font-semibold text-[#223127] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F6B52]"
          >
            <ArrowUp className="h-4 w-4 text-[#4F6B52]" />
            Kembali ke atas
          </a>
        </footer>
      </div>
    </section>
  );
}
