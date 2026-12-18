import fs from 'node:fs/promises';
import path from 'node:path';
import {
  convertPhotoToWebpBuffer,
  isSupportedPhotoExtension,
} from './image-utils.mjs';

const RAW_DIR = path.resolve(process.cwd(), 'raw-photos');
const OUT_DIR = path.resolve(process.cwd(), 'public/images');

/**
 * Mengompres semua foto dari folder `raw-photos/` (JPG, JPEG, PNG, HEIC, WebP, dll.)
 * menjadi `.webp` berukuran maksimal 1600px (lebar/tinggi) ke `public/images/`
 * agar halaman tetap ringan dan cepat dibuka di HP.
 */
async function compressAllPhotos() {
  await fs.mkdir(RAW_DIR, { recursive: true });
  await fs.mkdir(OUT_DIR, { recursive: true });

  const entries = await fs.readdir(RAW_DIR, { withFileTypes: true });
  const files = entries.filter(
    (entry) => entry.isFile() && isSupportedPhotoExtension(entry.name),
  );

  if (files.length === 0) {
    console.log(
      'Tidak ada foto mentah di folder raw-photos/. Taruh file .jpg, .jpeg, .png, atau .heic di raw-photos/ lalu jalankan ulang npm run compress-photos.',
    );
    return;
  }

  const seenBaseNames = new Map();

  for (const file of files) {
    const inputPath = path.join(RAW_DIR, file.name);
    const baseName = path.basename(file.name, path.extname(file.name));
    const outputPath = path.join(OUT_DIR, `${baseName}.webp`);

    if (seenBaseNames.has(baseName)) {
      console.warn(
        `⚠ Nama dasar ganda "${baseName}" (${seenBaseNames.get(baseName)} dan ${file.name}) — hasil akan menimpa public/images/${baseName}.webp`,
      );
    }
    seenBaseNames.set(baseName, file.name);

    const inputBuffer = await fs.readFile(inputPath);
    const outputBuffer = await convertPhotoToWebpBuffer(inputBuffer);
    await fs.writeFile(outputPath, outputBuffer);

    const beforeKb = (inputBuffer.length / 1024).toFixed(1);
    const afterKb = (outputBuffer.length / 1024).toFixed(1);
    console.log(
      `✔ ${file.name} (${beforeKb} KB) -> public/images/${baseName}.webp (${afterKb} KB)`,
    );
  }
}

compressAllPhotos().catch((error) => {
  console.error('Gagal mengompres foto:', error);
  process.exit(1);
});
