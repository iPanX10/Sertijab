import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';
import { Expand } from 'lucide-react';
import type { KenanganData, PhotoItem, TimelineMoment } from '../data/kenangan';

interface TimelineSectionProps {
  timeline: KenanganData['timeline'];
  onOpenPhoto: (photo: PhotoItem) => void;
}

// Setiap momen punya warna latar sendiri supaya terasa seperti bab cerita
const CHAPTER_TINTS = [
  'bg-[#E4ECDD]',
  'bg-[#F8DCD8]',
  'bg-[#FAF0C8]',
  'bg-[#DCEBEC]',
  'bg-[#E4ECDD]',
];

const BACKING_COLORS = [
  'bg-[#F6E3A1]',
  'bg-[#CDE3E4]',
  'bg-[#F2C6C0]',
  'bg-[#F6E3A1]',
  'bg-[#F2C6C0]',
];

const SMOOTH = { stiffness: 70, damping: 24, mass: 0.7 };

const textContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const textItem: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

interface MomentChapterProps {
  moment: TimelineMoment;
  index: number;
  total: number;
  onOpenPhoto: (photo: PhotoItem) => void;
}

function MomentChapter({ moment, index, total, onOpenPhoto }: MomentChapterProps) {
  const ref = useRef<HTMLElement | null>(null);
  const isEven = index % 2 === 0;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Foto "jatuh" miring lalu meluruskan diri saat bab berada di tengah layar
  const rotateRaw = useTransform(
    scrollYProgress,
    [0, 0.4, 0.6, 1],
    isEven ? [-8, 0, 0, 5] : [8, 0, 0, -5],
  );
  const photoYRaw = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const scaleRaw = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.86, 1, 1, 0.96]);
  const bigNumberYRaw = useTransform(scrollYProgress, [0, 1], [-30, 60]);

  // Pegas membuat gerakan mengikuti scroll terasa halus, tidak patah-patah
  const rotate = useSpring(rotateRaw, SMOOTH);
  const photoY = useSpring(photoYRaw, SMOOTH);
  const scale = useSpring(scaleRaw, SMOOTH);
  const bigNumberY = useSpring(bigNumberYRaw, SMOOTH);

  const photoItem: PhotoItem = {
    id: moment.id,
    src: moment.photo,
    alt: moment.photoAlt,
    caption: moment.photoCaption || moment.title,
    date: moment.date,
    aspect: 'landscape',
  };

  return (
    <article
      ref={ref}
      className={`relative -mt-10 flex min-h-[92vh] items-center overflow-hidden rounded-t-[2.75rem] px-4 pt-24 pb-20 first:mt-0 sm:px-6 ${CHAPTER_TINTS[index % CHAPTER_TINTS.length]}`}
      style={{ zIndex: index + 1 }}
    >
      {/* Penanda urutan bab, besar dan samar di belakang */}
      <motion.span
        style={{ y: bigNumberY }}
        className={`pointer-events-none absolute top-10 font-display text-[10rem] leading-none font-semibold text-white/60 select-none sm:text-[16rem] ${
          isEven ? 'right-4' : 'left-4'
        }`}
        aria-hidden="true"
      >
        {index + 1}
      </motion.span>

      <div className="relative mx-auto grid w-full max-w-5xl items-center gap-10 md:grid-cols-2 md:gap-16">
        {/* Foto */}
        <div className={isEven ? '' : 'md:order-2'}>
          <div className="relative mx-auto max-w-md">
            <div
              className={`absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-[2rem] ${BACKING_COLORS[index % BACKING_COLORS.length]}`}
              aria-hidden="true"
            />
            <motion.button
              type="button"
              style={{ rotate, y: photoY, scale }}
              whileHover={{ rotate: 0 }}
              onClick={() => onOpenPhoto(photoItem)}
              className="group relative block w-full cursor-zoom-in rounded-[2rem] bg-white p-3 text-left shadow-[0_22px_44px_-18px_rgba(34,49,39,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F6B52]"
              aria-label={`Perbesar foto momen: ${moment.title}`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.4rem] bg-[#E4ECDD]">
                <img
                  src={moment.photo}
                  alt={moment.photoAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#223127]/70 text-white backdrop-blur-xs">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
              {moment.photoCaption && (
                <p className="mt-3 px-2 pb-1 font-hand text-2xl leading-snug text-[#3C5540]">
                  {moment.photoCaption}
                </p>
              )}
            </motion.button>
          </div>
        </div>

        {/* Cerita */}
        <motion.div
          variants={textContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.35 }}
          className={isEven ? '' : 'md:order-1'}
        >
          <motion.p
            variants={textItem}
            className="font-hand text-3xl leading-none text-[#4F6B52] sm:text-4xl"
          >
            {moment.date}
          </motion.p>

          <motion.h3
            variants={textItem}
            className="mt-3 font-display text-3xl leading-tight font-semibold text-[#223127] sm:text-4xl"
          >
            {moment.title}
          </motion.h3>

          <motion.p
            variants={textItem}
            className="mt-4 text-base leading-relaxed text-[#3A4D3E] sm:text-lg"
          >
            {moment.story}
          </motion.p>

          <motion.p
            variants={textItem}
            className="mt-5 inline-flex items-center rounded-full bg-white/80 px-4 py-1.5 text-sm font-semibold text-[#4F6B52] ring-1 ring-[#D6E0CD]"
          >
            {moment.tag}
            <span className="ml-2 font-normal text-[#58695B]">
              bab {index + 1} dari {total}
            </span>
          </motion.p>
        </motion.div>
      </div>
    </article>
  );
}

export function TimelineSection({ timeline, onOpenPhoto }: TimelineSectionProps) {
  return (
    <section id="linimasa" className="scroll-mt-0">
      {/* Pembuka linimasa */}
      <div className="px-4 pt-24 pb-24 sm:px-6 sm:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-hand text-3xl text-[#4F6B52]">{timeline.eyebrow}</p>
          <h2 className="mt-2 font-display text-4xl leading-tight font-semibold text-[#223127] sm:text-5xl">
            {timeline.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#58695B] sm:text-lg">
            {timeline.subtitle}
          </p>
        </motion.div>
      </div>

      {/* Bab-bab cerita bertumpuk saat di-scroll */}
      <div>
        {timeline.moments.map((moment, index) => (
          <MomentChapter
            key={moment.id}
            moment={moment}
            index={index}
            total={timeline.moments.length}
            onOpenPhoto={onOpenPhoto}
          />
        ))}
      </div>
    </section>
  );
}
