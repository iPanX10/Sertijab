import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const OUT_DIR = path.resolve(process.cwd(), 'public/images');

const ARTWORKS = [
  {
    filename: 'hero-utama.webp',
    width: 1000,
    height: 1250,
    bgTop: '#F7EFE4',
    bgBottom: '#E9D6C0',
    accent: '#B5633C',
    secondary: '#6B7F6E',
    badge: 'FOTO UTAMA',
    title: 'Kak Laurita',
    subtitle: 'Mentor · Lab Manajemen Lanjut',
    motif: 'portrait',
  },
  {
    filename: 'momen-1.webp',
    width: 1200,
    height: 900,
    bgTop: '#F6EEE3',
    bgBottom: '#E6D4BF',
    accent: '#B5633C',
    secondary: '#8C6E58',
    badge: 'MOMEN 01',
    title: 'Hari Pertama di Lab',
    subtitle: 'Awal Pertemuan · Lab Manajemen Lanjut',
    motif: 'desk',
  },
  {
    filename: 'momen-2.webp',
    width: 1200,
    height: 900,
    bgTop: '#F4EDE2',
    bgBottom: '#E4D8C8',
    accent: '#9E5835',
    secondary: '#5B6F5E',
    badge: 'MOMEN 02',
    title: 'Catatan & Diskusi',
    subtitle: 'Bedah Materi Bersama Mentor',
    motif: 'notes',
  },
  {
    filename: 'momen-3.webp',
    width: 1200,
    height: 900,
    bgTop: '#EFE3D3',
    bgBottom: '#DFC7AC',
    accent: '#B5633C',
    secondary: '#7A5C48',
    badge: 'MOMEN 03',
    title: 'Sore Menjelang Tenggat',
    subtitle: 'Belajar Tetap Tenang Bersama',
    motif: 'coffee',
  },
  {
    filename: 'momen-4.webp',
    width: 1200,
    height: 900,
    bgTop: '#F5EDE1',
    bgBottom: '#E3D4C0',
    accent: '#B5633C',
    secondary: '#6A7B68',
    badge: 'MOMEN 04',
    title: 'Obrolan di Sela Jadwal',
    subtitle: 'Ruang Lab yang Terasa Hangat',
    motif: 'window',
  },
  {
    filename: 'momen-5.webp',
    width: 1200,
    height: 900,
    bgTop: '#F7EFE4',
    bgBottom: '#E7D1B7',
    accent: '#B5633C',
    secondary: '#C98F55',
    badge: 'MOMEN 05',
    title: 'Melangkah ke Babak Baru',
    subtitle: 'Bekal Berharga Menuju Januari 2027',
    motif: 'celebration',
  },
  {
    filename: 'galeri-1.webp',
    width: 960,
    height: 1200,
    bgTop: '#F6ECE0',
    bgBottom: '#E5D1B9',
    accent: '#B5633C',
    secondary: '#6B7F6E',
    badge: 'GALERI 01',
    title: 'Diskusi Pagi',
    subtitle: 'Ganti dengan foto momen #1',
    motif: 'desk',
  },
  {
    filename: 'galeri-2.webp',
    width: 1200,
    height: 900,
    bgTop: '#F3ECE2',
    bgBottom: '#E1D3C2',
    accent: '#9E5835',
    secondary: '#6A7B68',
    badge: 'GALERI 02',
    title: 'Coretan Konsep',
    subtitle: 'Ganti dengan foto momen #2',
    motif: 'notes',
  },
  {
    filename: 'galeri-3.webp',
    width: 1000,
    height: 1000,
    bgTop: '#F4EAE0',
    bgBottom: '#E4CEB6',
    accent: '#B5633C',
    secondary: '#8C6E58',
    badge: 'GALERI 03',
    title: 'Cahaya Sore di Lab',
    subtitle: 'Ganti dengan foto momen #3',
    motif: 'window',
  },
  {
    filename: 'galeri-4.webp',
    width: 960,
    height: 1200,
    bgTop: '#F7EFE5',
    bgBottom: '#E7D5C1',
    accent: '#B5633C',
    secondary: '#5B6F5E',
    badge: 'GALERI 04',
    title: 'Sesi Evaluasi',
    subtitle: 'Ganti dengan foto momen #4',
    motif: 'portrait',
  },
  {
    filename: 'galeri-5.webp',
    width: 1200,
    height: 900,
    bgTop: '#F2E7D8',
    bgBottom: '#DEC6AC',
    accent: '#9E5835',
    secondary: '#7A5C48',
    badge: 'GALERI 05',
    title: 'Istirahat Sejenak',
    subtitle: 'Ganti dengan foto momen #5',
    motif: 'coffee',
  },
  {
    filename: 'galeri-6.webp',
    width: 1000,
    height: 1000,
    bgTop: '#F5EDE1',
    bgBottom: '#E4D2BE',
    accent: '#B5633C',
    secondary: '#6B7F6E',
    badge: 'GALERI 06',
    title: 'Persiapan Presentasi',
    subtitle: 'Ganti dengan foto momen #6',
    motif: 'notes',
  },
  {
    filename: 'galeri-7.webp',
    width: 960,
    height: 1200,
    bgTop: '#F6ECE0',
    bgBottom: '#E5CEB5',
    accent: '#B5633C',
    secondary: '#C98F55',
    badge: 'GALERI 07',
    title: 'Dokumentasi Tim',
    subtitle: 'Ganti dengan foto momen #7',
    motif: 'celebration',
  },
  {
    filename: 'galeri-8.webp',
    width: 1200,
    height: 900,
    bgTop: '#F7EFE4',
    bgBottom: '#E6D2BC',
    accent: '#B5633C',
    secondary: '#6B7F6E',
    badge: 'GALERI 08',
    title: 'Terima Kasih, Kak',
    subtitle: 'Ganti dengan foto momen #8',
    motif: 'celebration',
  },
];

function renderMotif(spec) {
  const cx = spec.width / 2;
  const cy = spec.height * 0.43;

  switch (spec.motif) {
    case 'portrait':
      return `
        <circle cx="${cx}" cy="${cy}" r="185" fill="${spec.accent}" fill-opacity="0.10" />
        <circle cx="${cx}" cy="${cy}" r="140" fill="#FFFDF9" fill-opacity="0.72" stroke="${spec.accent}" stroke-opacity="0.28" stroke-width="2" />
        <circle cx="${cx}" cy="${cy - 34}" r="42" fill="${spec.accent}" fill-opacity="0.26" />
        <path d="M${cx - 68} ${cy + 78}c8-40 34-60 68-60s60 20 68 60" fill="${spec.accent}" fill-opacity="0.22" />
        <path d="M${cx - 115} ${cy - 85}q35-40 70 0" stroke="${spec.secondary}" stroke-opacity="0.38" stroke-width="3" fill="none" stroke-linecap="round"/>
      `;
    case 'desk':
      return `
        <rect x="${cx - 170}" y="${cy - 75}" width="340" height="190" rx="22" fill="#FFFDF9" fill-opacity="0.76" stroke="${spec.accent}" stroke-opacity="0.26" stroke-width="2"/>
        <rect x="${cx - 125}" y="${cy - 40}" width="150" height="110" rx="10" fill="${spec.accent}" fill-opacity="0.16"/>
        <line x1="${cx - 102}" y1="${cy - 10}" x2="${cx - 2}" y2="${cy - 10}" stroke="${spec.accent}" stroke-opacity="0.45" stroke-width="4" stroke-linecap="round"/>
        <line x1="${cx - 102}" y1="${cy + 14}" x2="${cx - 22}" y2="${cy + 14}" stroke="${spec.accent}" stroke-opacity="0.3" stroke-width="4" stroke-linecap="round"/>
        <circle cx="${cx + 92}" cy="${cy + 18}" r="36" fill="${spec.secondary}" fill-opacity="0.22"/>
      `;
    case 'notes':
      return `
        <rect x="${cx - 130}" y="${cy - 105}" width="210" height="230" rx="16" transform="rotate(-6 ${cx} ${cy})" fill="#FFFDF9" fill-opacity="0.82" stroke="${spec.accent}" stroke-opacity="0.24" stroke-width="2"/>
        <rect x="${cx - 60}" y="${cy - 85}" width="210" height="230" rx="16" transform="rotate(5 ${cx} ${cy})" fill="#FFFDF9" fill-opacity="0.9" stroke="${spec.secondary}" stroke-opacity="0.28" stroke-width="2"/>
        <line x1="${cx - 20}" y1="${cy - 25}" x2="${cx + 100}" y2="${cy - 20}" stroke="${spec.accent}" stroke-opacity="0.45" stroke-width="4" stroke-linecap="round"/>
        <line x1="${cx - 22}" y1="${cy + 5}" x2="${cx + 85}" y2="${cy + 10}" stroke="${spec.accent}" stroke-opacity="0.32" stroke-width="4" stroke-linecap="round"/>
        <line x1="${cx - 24}" y1="${cy + 35}" x2="${cx + 68}" y2="${cy + 40}" stroke="${spec.secondary}" stroke-opacity="0.35" stroke-width="4" stroke-linecap="round"/>
      `;
    case 'coffee':
      return `
        <circle cx="${cx}" cy="${cy + 20}" r="145" fill="${spec.accent}" fill-opacity="0.09"/>
        <rect x="${cx - 62}" y="${cy - 30}" width="124" height="108" rx="22" fill="#FFFDF9" fill-opacity="0.86" stroke="${spec.accent}" stroke-opacity="0.3" stroke-width="2"/>
        <path d="M${cx + 62} ${cy - 8}c28 0 36 48 0 48" fill="none" stroke="${spec.accent}" stroke-opacity="0.38" stroke-width="6" stroke-linecap="round"/>
        <path d="M${cx - 20} ${cy - 54}c-8-18 10-28 2-44M${cx + 16} ${cy - 52}c-8-18 10-28 2-44" fill="none" stroke="${spec.secondary}" stroke-opacity="0.42" stroke-width="4" stroke-linecap="round"/>
      `;
    case 'window':
      return `
        <rect x="${cx - 125}" y="${cy - 120}" width="250" height="240" rx="125" fill="#FFFDF9" fill-opacity="0.72" stroke="${spec.accent}" stroke-opacity="0.28" stroke-width="2"/>
        <line x1="${cx}" y1="${cy - 120}" x2="${cx}" y2="${cy + 120}" stroke="${spec.accent}" stroke-opacity="0.22" stroke-width="2"/>
        <line x1="${cx - 125}" y1="${cy + 10}" x2="${cx + 125}" y2="${cy + 10}" stroke="${spec.accent}" stroke-opacity="0.22" stroke-width="2"/>
        <circle cx="${cx + 42}" cy="${cy - 45}" r="34" fill="#D69F66" fill-opacity="0.38"/>
      `;
    case 'celebration':
    default:
      return `
        <circle cx="${cx}" cy="${cy}" r="165" fill="${spec.accent}" fill-opacity="0.09"/>
        <path d="M${cx} ${cy - 90}l22 52 56 6-42 38 12 56-48-28-48 28 12-56-42-38 56-6z" fill="#FFFDF9" fill-opacity="0.88" stroke="${spec.accent}" stroke-opacity="0.36" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="${cx - 135}" cy="${cy - 65}" r="10" fill="${spec.secondary}" fill-opacity="0.38"/>
        <circle cx="${cx + 145}" cy="${cy + 45}" r="14" fill="${spec.accent}" fill-opacity="0.3"/>
      `;
  }
}

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function buildSvg(spec) {
  const safeBadge = escapeXml(spec.badge);
  const safeTitle = escapeXml(spec.title);
  const safeSubtitle = escapeXml(spec.subtitle);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${spec.width}" height="${spec.height}" viewBox="0 0 ${spec.width} ${spec.height}">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${spec.bgTop}" />
        <stop offset="100%" stop-color="${spec.bgBottom}" />
      </linearGradient>
    </defs>
    <rect width="${spec.width}" height="${spec.height}" fill="url(#bg)" />
    <circle cx="${spec.width * 0.16}" cy="${spec.height * 0.14}" r="${spec.width * 0.22}" fill="#FFFDF9" fill-opacity="0.35" />
    <circle cx="${spec.width * 0.85}" cy="${spec.height * 0.86}" r="${spec.width * 0.26}" fill="${spec.accent}" fill-opacity="0.08" />

    ${renderMotif(spec)}

    <rect x="${spec.width / 2 - 92}" y="${spec.height * 0.68}" width="184" height="36" rx="18" fill="#FFFDF9" fill-opacity="0.86" stroke="${spec.accent}" stroke-opacity="0.28" stroke-width="1.5"/>
    <text x="${spec.width / 2}" y="${spec.height * 0.68 + 23}" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="700" letter-spacing="2.2" fill="${spec.accent}">${safeBadge}</text>

    <text x="${spec.width / 2}" y="${spec.height * 0.78}" text-anchor="middle" font-family="Georgia, serif" font-size="40" font-weight="600" fill="#2B2118">${safeTitle}</text>
    <text x="${spec.width / 2}" y="${spec.height * 0.835}" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#6B5A4E">${safeSubtitle}</text>
  </svg>`;
}

async function generate() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  for (const spec of ARTWORKS) {
    const svgBuffer = Buffer.from(buildSvg(spec), 'utf-8');
    const outPath = path.join(OUT_DIR, spec.filename);
    await sharp(svgBuffer)
      .webp({ quality: 84 })
      .toFile(outPath);
    const stat = await fs.stat(outPath);
    console.log(`Generated ${spec.filename} (${(stat.size / 1024).toFixed(1)} KB)`);
  }
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
