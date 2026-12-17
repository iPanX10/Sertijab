import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const RAW_DIR = path.resolve(process.cwd(), 'raw-photos');
const OUT_DIR = path.resolve(process.cwd(), 'public/images');
const SUPPORTED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.tiff']);

/**
 * Mengompres semua foto dari folder `raw-photos/` menjadi `.webp`
 * berukuran maksimal 1600px (lebar/tinggi) ke `public/images/`
 * agar halaman tetap ringan dan cepat dibuka di HP.
 */
async function compressAllPhotos() {
  await fs.mkdir(RAW_DIR, { recursive: true });
  await fs.mkdir(OUT_DIR, { recursive: true });

  const entries = await fs.readdir(RAW_DIR, { withFileTypes: true });
  const files = entries.filter(
    (entry) =>
      entry.isFile() &&
      SUPPORTED_EXTENSIONS.has(path.extname(entry.name).toLowerCase()),
  );

  if (files.length === 0) {
    console.log(
      'Tidak ada foto mentah di folder raw-photos/. Taruh file .jpg/.png di raw-photos/ lalu jalankan ulang npm run compress-photos.',
    );
    return;
  }

  for (const file of files) {
    const inputPath = path.join(RAW_DIR, file.name);
    const baseName = path.basename(file.name, path.extname(file.name));
    const outputPath = path.join(OUT_DIR, `${baseName}.webp`);

    const beforeStat = await fs.stat(inputPath);

    await sharp(inputPath)
      .rotate() // Pertahankan orientasi EXIF dari kamera HP
      .resize({
        width: 1600,
        height: 1600,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality: 80, effort: 5 })
      .toFile(outputPath);

    const afterStat = await fs.stat(outputPath);
    const beforeKb = (beforeStat.size / 1024).toFixed(1);
    const afterKb = (afterStat.size / 1024).toFixed(1);
    console.log(`✔ ${file.name} (${beforeKb} KB) -> public/images/${baseName}.webp (${afterKb} KB)`);
  }
}

compressAllPhotos().catch((error) => {
  console.error('Gagal mengompres foto:', error);
  process.exit(1);
});
