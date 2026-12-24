import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Leaf } from 'lucide-react';

interface NavbarProps {
  brandLabel: string;
  labName: string;
}

const navLinks = [
  { href: '#pembuka', label: 'Pembuka' },
  { href: '#linimasa', label: 'Linimasa' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#scrapbook', label: 'Album' },
  { href: '#pelajaran', label: 'Pelajaran' },
  { href: '#surat', label: 'Surat' },
];

export function Navbar({ brandLabel, labName }: NavbarProps) {
  const [active, setActive] = useState('pembuka');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Tandai bagian yang sedang dibaca
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex flex-col items-center px-3 pt-3">
      {/* Garis progres baca */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-[#F2C6C0] via-[#F6E3A1] to-[#9DB598]"
        aria-hidden="true"
      />

      <div className="pointer-events-auto flex w-full max-w-3xl items-center justify-between gap-3 rounded-full border border-[#D6E0CD] bg-[#FAF8EF]/85 py-2 pr-2 pl-2.5 shadow-[0_10px_30px_-14px_rgba(34,49,39,0.3)] backdrop-blur-md">
        <a
          href="#pembuka"
          className="flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F6B52]"
        >
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#4F6B52] text-[#F6E3A1]"
            aria-hidden="true"
          >
            <Leaf className="h-4.5 w-4.5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-sm font-semibold text-[#223127]">
              {brandLabel}
            </span>
            <span className="hidden text-[11px] text-[#58695B] sm:block">
              {labName}
            </span>
          </span>
        </a>

        <nav
          aria-label="Navigasi bagian halaman"
          className="hidden items-center gap-0.5 md:flex"
        >
          {navLinks.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F6B52] ${
                  isActive
                    ? 'bg-[#4F6B52] text-[#FAF8EF]'
                    : 'text-[#58695B] hover:bg-[#E4ECDD] hover:text-[#223127]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <a
          href="#surat"
          className="inline-flex items-center rounded-full bg-[#F6E3A1] px-4 py-2 text-xs font-semibold text-[#223127] transition-colors hover:bg-[#F2D982] md:hidden"
        >
          Baca surat
        </a>
      </div>
    </header>
  );
}
