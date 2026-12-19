import { motion } from 'framer-motion';
import { Ear, HeartHandshake, Leaf, Lightbulb, Sparkles } from 'lucide-react';
import type { KenanganData } from '../data/kenangan';

interface LessonsSectionProps {
  lessons: KenanganData['lessons'];
}

const ICONS = [Lightbulb, Leaf, Ear, Sparkles, HeartHandshake];

const CARD_STYLES = [
  { bg: 'bg-[#FAF0C8]', chip: 'bg-[#F6E3A1]', rotate: -1.2 },
  { bg: 'bg-[#F8DCD8]', chip: 'bg-[#F2C6C0]', rotate: 1.1 },
  { bg: 'bg-[#DCEBEC]', chip: 'bg-[#CDE3E4]', rotate: -0.8 },
  { bg: 'bg-[#E4ECDD]', chip: 'bg-[#C9DAC2]', rotate: 1.3 },
  { bg: 'bg-[#FAF0C8]', chip: 'bg-[#F6E3A1]', rotate: -1 },
];

export function LessonsSection({ lessons }: LessonsSectionProps) {
  return (
    <section
      id="pelajaran"
      className="scroll-mt-0 overflow-hidden rounded-t-[2.75rem] bg-[#FFFFFF]/70 px-4 py-24 sm:px-6 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-hand text-3xl text-[#4F6B52]">{lessons.eyebrow}</p>
          <h2 className="mt-2 font-display text-4xl leading-tight font-semibold text-[#223127] sm:text-5xl">
            {lessons.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#58695B] sm:text-lg">
            {lessons.subtitle}
          </p>
        </motion.div>

        {/* Kutipan dalam balon bicara */}
        <motion.blockquote
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ type: 'spring', stiffness: 70, damping: 18 }}
          className="relative mx-auto mt-14 max-w-3xl rounded-[2.5rem] bg-[#4F6B52] p-8 text-[#FAF8EF] shadow-[0_24px_50px_-22px_rgba(34,49,39,0.55)] sm:p-12"
        >
          <p className="font-hand text-3xl leading-snug sm:text-4xl">
            {lessons.quote}
          </p>
          <footer className="mt-5 text-sm font-medium text-[#E4ECDD]">
            {lessons.quoteContext}
          </footer>
          {/* Ekor balon bicara */}
          <span
            className="absolute -bottom-4 left-12 h-8 w-8 rotate-45 rounded-sm bg-[#4F6B52]"
            aria-hidden="true"
          />
        </motion.blockquote>

        {/* Kartu pelajaran warna-warni */}
        <div className="mt-20 grid gap-6 md:grid-cols-2">
          {lessons.items.map((item, index) => {
            const style = CARD_STYLES[index % CARD_STYLES.length];
            const Icon = ICONS[index % ICONS.length];
            const isLastOdd =
              index === lessons.items.length - 1 && lessons.items.length % 2 === 1;

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 50, rotate: style.rotate * 3 }}
                whileInView={{ opacity: 1, y: 0, rotate: style.rotate }}
                whileHover={{ rotate: 0, y: -6 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  type: 'spring',
                  stiffness: 80,
                  damping: 18,
                  delay: (index % 2) * 0.1,
                }}
                className={`rounded-[2rem] p-7 shadow-[0_14px_30px_-18px_rgba(34,49,39,0.35)] ${style.bg} ${
                  isLastOdd ? 'md:col-span-2 md:mx-auto md:max-w-xl' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl text-[#4F6B52] ${style.chip}`}
                    aria-hidden="true"
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-white/80 px-3.5 py-1 text-xs font-semibold text-[#3C5540]">
                    {item.highlight}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl leading-snug font-semibold text-[#223127] sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-[#3A4D3E]">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
