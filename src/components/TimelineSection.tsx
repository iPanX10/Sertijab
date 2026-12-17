import { motion } from 'framer-motion';
import { Calendar, Expand } from 'lucide-react';
import type { KenanganData, PhotoItem } from '../data/kenangan';

interface TimelineSectionProps {
  timeline: KenanganData['timeline'];
  onOpenPhoto: (photo: PhotoItem) => void;
}

export function TimelineSection({ timeline, onOpenPhoto }: TimelineSectionProps) {
  return (
    <section
      id="linimasa"
      className="scroll-mt-16 border-t border-[#E7DCCD]/70 bg-[#F4EDE2]/55 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        {/* Heading Linimasa */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B5633C]">
            {timeline.eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#2B2118] sm:text-4xl">
            {timeline.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#6B5A4E]">
            {timeline.subtitle}
          </p>
        </motion.div>

        {/* Daftar Momen Linimasa */}
        <div className="relative mt-12 sm:mt-16">
          {/* Garis vertikal linimasa */}
          <div
            className="absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-[#D69F66]/30 via-[#B5633C]/45 to-[#D69F66]/30 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-10 sm:space-y-14">
            {timeline.moments.map((moment, idx) => {
              const isEven = idx % 2 === 0;
              const photoItem: PhotoItem = {
                id: moment.id,
                src: moment.photo,
                alt: moment.photoAlt,
                caption: moment.photoCaption || moment.title,
                date: moment.date,
                aspect: 'landscape',
              };

              return (
                <motion.article
                  key={moment.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.55, delay: 0.05 }}
                  className="relative pl-11 md:grid md:grid-cols-2 md:items-center md:gap-10 md:pl-0"
                >
                  {/* Titik simpul linimasa */}
                  <span
                    className="absolute top-5 left-4 z-10 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#FFFDF9] bg-[#B5633C] shadow-xs md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                    aria-hidden="true"
                  />

                  {/* Kolom Foto */}
                  <div
                    className={
                      isEven
                        ? 'md:pr-8'
                        : 'md:order-2 md:pl-8'
                    }
                  >
                    <button
                      type="button"
                      onClick={() => onOpenPhoto(photoItem)}
                      className="group block w-full cursor-zoom-in rounded-2xl border border-[#E7DCCD] bg-[#FFFDF9] p-2.5 text-left shadow-[0_12px_28px_-14px_rgba(43,33,24,0.16)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5633C]"
                      aria-label={`Perbesar foto momen: ${moment.title}`}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EFE6D8]">
                        <img
                          src={moment.photo}
                          alt={moment.photoAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-[#2B2118]/68 px-2 py-1 text-[11px] font-medium text-[#FFFDF9] opacity-0 transition-opacity group-hover:opacity-100 sm:opacity-85">
                          <Expand className="h-3 w-3" />
                        </span>
                      </div>
                      {moment.photoCaption && (
                        <p className="mt-2 px-1 font-serif-body text-xs italic text-[#6B5A4E]">
                          {moment.photoCaption}
                        </p>
                      )}
                    </button>
                  </div>

                  {/* Kolom Cerita & Tanggal */}
                  <div
                    className={
                      isEven
                        ? 'mt-4 md:mt-0 md:pl-8'
                        : 'mt-4 md:order-1 md:mt-0 md:pr-8 md:text-right'
                    }
                  >
                    <div
                      className={`flex flex-wrap items-center gap-2 ${
                        isEven ? '' : 'md:justify-end'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF9] px-3 py-1 text-xs font-semibold text-[#934B29] ring-1 ring-[#E7DCCD]">
                        <Calendar className="h-3 w-3 text-[#B5633C]" />
                        {moment.date}
                      </span>
                      <span className="text-xs font-medium text-[#6B5A4E]">
                        · {moment.tag}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-[#2B2118] sm:text-2xl">
                      {moment.title}
                    </h3>

                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#54463C] sm:text-base">
                      {moment.story}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
