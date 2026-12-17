import { motion } from 'framer-motion';
import { ArrowUp, Feather } from 'lucide-react';
import type { KenanganData } from '../data/kenangan';

interface ClosingLetterSectionProps {
  letter: KenanganData['letter'];
  footerNote: string;
}

export function ClosingLetterSection({
  letter,
  footerNote,
}: ClosingLetterSectionProps) {
  return (
    <section
      id="surat"
      className="scroll-mt-16 border-t border-[#E7DCCD]/70 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-3xl">
        {/* Heading Surat */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B5633C]">
            {letter.eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#2B2118] sm:text-4xl">
            {letter.title}
          </h2>
        </motion.div>

        {/* Lembar Surat Penutup */}
        <motion.article
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.06 }}
          className="relative mt-10 rounded-3xl border border-[#E7DCCD] bg-[#FFFDF9] p-6 shadow-[0_22px_50px_-24px_rgba(43,33,24,0.2)] sm:p-11"
        >
          {/* Aksen garis surat hangat di bagian atas */}
          <div
            className="mb-7 flex items-center justify-between border-b border-[#E7DCCD]/80 pb-4"
          >
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#6B5A4E]">
              <Feather className="h-3.5 w-3.5 text-[#B5633C]" />
              <span>{letter.dateLabel}</span>
            </div>
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#B5633C]/70"
              aria-hidden="true"
            />
          </div>

          <p className="font-display text-xl font-semibold text-[#2B2118] sm:text-2xl">
            {letter.salutation}
          </p>

          <div className="mt-5 space-y-4 font-serif-body text-base leading-[1.82] text-[#3B2E25] sm:text-[17px]">
            {letter.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <p className="mt-6 rounded-2xl bg-[#F4EDE2]/80 px-5 py-4 font-serif-body text-[15px] italic leading-relaxed text-[#4E3F35] sm:text-base">
            {letter.closingWish}
          </p>

          <div className="mt-8 border-t border-[#E7DCCD]/80 pt-6">
            <p className="text-sm text-[#6B5A4E]">{letter.signature.closing}</p>
            <p className="mt-1.5 font-display text-xl font-semibold text-[#2B2118]">
              {letter.signature.name}
            </p>
            <p className="text-xs font-medium text-[#934B29]">
              {letter.signature.role}
            </p>
          </div>
        </motion.article>

        {/* Footer Sederhana */}
        <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#E7DCCD]/70 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs leading-relaxed text-[#6B5A4E]">
            {footerNote}
          </p>
          <a
            href="#pembuka"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E7DCCD] bg-[#FFFDF9] px-4 py-2 text-xs font-semibold text-[#2B2118] transition-colors hover:bg-[#F4EDE2]"
          >
            <ArrowUp className="h-3.5 w-3.5 text-[#B5633C]" />
            <span>Kembali ke Atas</span>
          </a>
        </footer>
      </div>
    </section>
  );
}
