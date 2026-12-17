import { motion, useScroll, useSpring } from 'framer-motion';

interface NavbarProps {
  brandLabel: string;
  labName: string;
}

const navLinks = [
  { href: '#pembuka', label: 'Pembuka' },
  { href: '#linimasa', label: 'Linimasa' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#pelajaran', label: 'Pelajaran' },
  { href: '#surat', label: 'Surat' },
];

export function Navbar({ brandLabel, labName }: NavbarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-30 border-b border-[#E7DCCD]/70 bg-[#FBF7F0]/88 backdrop-blur-md">
      {/* Indikator progres baca tipis di bagian paling atas */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-[#D69F66] via-[#B5633C] to-[#934B29]"
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#pembuka"
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B5633C]/12 font-display text-sm font-semibold text-[#B5633C] ring-1 ring-[#B5633C]/25 transition-colors group-hover:bg-[#B5633C] group-hover:text-[#FBF7F0]"
            aria-hidden="true"
          >
            L
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm font-semibold text-[#2B2118] sm:text-base">
              {brandLabel}
            </span>
            <span className="block text-[11px] text-[#6B5A4E]">{labName}</span>
          </div>
        </a>

        <nav aria-label="Navigasi bagian halaman" className="hidden items-center gap-1 sm:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-[#6B5A4E] transition-colors hover:bg-[#F4EDE2] hover:text-[#2B2118] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5633C] md:text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Navigasi ringkas untuk layar HP */}
        <a
          href="#surat"
          className="inline-flex items-center rounded-full bg-[#F4EDE2] px-3 py-1.5 text-xs font-medium text-[#2B2118] ring-1 ring-[#E7DCCD] transition-colors hover:bg-[#EDE1D0] sm:hidden"
        >
          Baca Surat
        </a>
      </div>
    </header>
  );
}
