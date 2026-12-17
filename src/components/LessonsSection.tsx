import { motion } from 'framer-motion';
import { Quote, Sparkles } from 'lucide-react';
import type { KenanganData } from '../data/kenangan';

interface LessonsSectionProps {
  lessons: KenanganData['lessons'];
}

export function LessonsSection({ lessons }: LessonsSectionProps) {
  return (
    <section
      id="pelajaran"
      className="scroll-mt-16 border-t border-[#E7DCCD]/70 bg-[#F4EDE2]/55 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* Heading Pelajaran */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B5633C]">
            {lessons.eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#2B2118] sm:text-4xl">
            {lessons.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#6B5A4E]">
            {lessons.subtitle}
          </p>
        </motion.div>

        {/* Kutipan Utama dari Mentor */}
        <motion.blockquote
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="relative mx-auto mt-10 max-w-3xl rounded-3xl border border-[#E7DCCD] bg-[#FFFDF9] p-6 shadow-[0_14px_34px_-18px_rgba(43,33,24,0.16)] sm:p-9"
        >
          <Quote
            className="mb-3 h-7 w-7 text-[#D69F66]"
            aria-hidden="true"
          />
          <p className="font-serif-body text-lg italic leading-relaxed text-[#2B2118] sm:text-xl">
            {lessons.quote}
          </p>
          <footer className="mt-4 flex items-center gap-2 text-xs font-medium text-[#6B5A4E] sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#B5633C]" />
            <span>{lessons.quoteContext}</span>
          </footer>
        </motion.blockquote>

        {/* Grid Kartu Pelajaran */}
        <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 lg:gap-6">
          {lessons.items.map((item, idx) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.06, 0.24) }}
              className={`group rounded-2xl border border-[#E7DCCD] bg-[#FFFDF9] p-6 shadow-[0_10px_28px_-16px_rgba(43,33,24,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D69F66] ${
                idx === lessons.items.length - 1 && lessons.items.length % 2 === 1
                  ? 'md:col-span-2 md:mx-auto md:max-w-xl'
                  : ''
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-2xl font-semibold text-[#D69F66]">
                  {item.number}
                </span>
                <span className="rounded-full bg-[#F4EDE2] px-3 py-1 text-xs font-semibold text-[#934B29]">
                  {item.highlight}
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-[#2B2118]">
                {item.title}
              </h3>

              <p className="mt-2.5 text-[15px] leading-relaxed text-[#54463C] sm:text-base">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
