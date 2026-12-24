import { useState, type CSSProperties, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { PhotoItem } from '../data/kenangan';

// Foto khusus album: taruh di public/images/album/
// Nama file harus sama persis (huruf besar/kecil dan .jpg/.png berpengaruh)
export const albumPhotos: PhotoItem[] = [
  't2.webp', 't3.webp', 'hero.jpeg', 'DSCF3888.webp', 'DSCF4626.webp', 'DSCF4748.webp', '13.webp', '3.webp',
].map((file, i) => ({
  id: `album-${i + 1}`,
  src: `/images/${file}`,
  alt: `Foto album ${i + 1}`,
  caption: '',
}));

interface Props {
  photos: PhotoItem[];
  onOpenPhoto: (photo: PhotoItem) => void;
}

// Tepi bergerigi ala perangko
const perforated: CSSProperties = {
  background:
    'radial-gradient(circle, #FAF8EF 5px, transparent 5.5px) -9px -9px / 18px 18px round, #223127',
};

function Photo({ photo, onOpen, className, hidden }: { photo: PhotoItem; onOpen: Props["onOpenPhoto"]; className: string; hidden?: boolean }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(photo)}
      tabIndex={hidden ? -1 : undefined}
      aria-label={`Perbesar ${photo.alt}`}
      className={`block overflow-hidden focus-visible:outline-3 focus-visible:outline-[#C4604A] ${className}`}
    >
      <img src={photo.src} alt={photo.alt} loading="lazy" className="h-full w-full object-cover" />
    </button>
  );
}

function Stamp({ photo, onOpen, className }: { photo: PhotoItem; onOpen: Props['onOpenPhoto']; className: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: -80, scale: 1.15 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ scale: 1.07 }}
      transition={{ type: 'spring', stiffness: 160, damping: 14 }}
    >
    <motion.figure
      className="p-3"
      style={perforated}
      animate={{ rotate: [-2, 2, -2], y: [0, -8, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <Photo photo={photo} onOpen={onOpen} className="aspect-[4/5] w-full" />
    </motion.figure>
    </motion.div>
  );
}

function Postmark({ children, className }: { children: ReactNode; className: string }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 2.4, rotate: -30 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.3 }}
      className={`flex h-28 w-28 items-center justify-center rounded-full border-4 border-double border-current p-3 text-center font-display text-base font-bold leading-tight ${className}`}
    >
      {children}
    </motion.div>
  );
}

const holes: CSSProperties = {
  backgroundImage: 'repeating-linear-gradient(90deg, #FAF8EF 0 10px, transparent 10px 22px)',
};

export function ScrapbookSection({ photos, onOpenPhoto }: Props) {
  const [paused, setPaused] = useState(false);
  if (photos.length < 3) return null;
  const stamps = photos.slice(0, 3);
  const rest = photos.slice(3);
  const film = rest.length ? rest : photos;

  return (
    <section id="scrapbook" className="overflow-hidden bg-[#F3EBD8] px-4 py-20">
      <style>{`
        @keyframes film-run { to { transform: translateX(-50%); } }
        .film-track { animation: film-run 45s linear infinite; }
        .film-track:hover, .film-track:focus-within { animation-play-state: paused !important; }
        @media (prefers-reduced-motion: reduce) { .film-track { animation: none; } }
      `}</style>
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-display text-4xl font-semibold text-[#223127]">Album Tempel ManLan</h2>
        <p className="mt-3 text-center text-[#58695B]">Ketuk foto mana saja untuk melihat lebih dekat.</p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-10">
          <Stamp photo={stamps[0]} onOpen={onOpenPhoto} className="w-64 -rotate-6" />
          <Postmark className="rotate-12 text-[#8C5A45]">Lab Manajemen Lanjut</Postmark>
          <Stamp photo={stamps[1]} onOpen={onOpenPhoto} className="w-52 rotate-3" />
        </div>
      </div>

      {/* Strip film miring, bisa digeser di layar kecil */}
      <div className="-mx-8 my-24 -rotate-6 bg-[#223127] py-2 shadow-xl">
        <div className="h-3" style={holes} />
        <div className="overflow-hidden py-2">
          <div className="film-track flex w-max" style={{ animationPlayState: paused ? 'paused' : 'running' }}>
            {[0, 1, 2, 3].map((copy) => (
              <div key={copy} className="flex gap-2 pr-2" aria-hidden={copy > 0}>
                {film.map((p) => (
                  <Photo key={p.id} hidden={copy > 0} photo={p} onOpen={onOpenPhoto} className="h-44 w-44 shrink-0 sm:h-52 sm:w-52" />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="h-3" style={holes} />
      </div>

      <div className="-mt-14 mb-14 text-center">
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          className="rounded-full bg-[#4F6B52] px-5 py-2 text-sm font-semibold text-[#FAF8EF] motion-reduce:hidden"
        >
          {paused ? 'Jalankan film' : 'Jeda film'}
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-10">
        <Postmark className="-rotate-12 text-[#4F6B52]">Terima kasih Kak Lau</Postmark>
        <Stamp photo={stamps[2]} onOpen={onOpenPhoto} className="w-64 rotate-6" />
        <Postmark className="rotate-6 text-[#8C5A45]">Karawaci 2026</Postmark>
      </div>
    </section>
  );
}
