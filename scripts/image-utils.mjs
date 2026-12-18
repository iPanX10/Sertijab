import decodeHeic from 'heic-decode';
import path from 'node:path';
import sharp from 'sharp';

export const SUPPORTED_PHOTO_EXTENSIONS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.heic',
  '.heif',
  '.webp',
  '.avif',
  '.tiff',
]);

export const HEIC_EXTENSIONS = new Set(['.heic', '.heif']);

const HEIC_BRANDS = new Set(['mif1', 'msf1', 'heic', 'heix', 'hevc', 'hevx']);

/**
 * Mengecek apakah ekstensi file termasuk format yang didukung.
 * @param {string} filePath
 */
export function isSupportedPhotoExtension(filePath) {
  return SUPPORTED_PHOTO_EXTENSIONS.has(path.extname(filePath).toLowerCase());
}

/**
 * Mengecek apakah ekstensi file adalah HEIC/HEIF.
 * @param {string} filePath
 */
export function isHeicExtension(filePath) {
  return HEIC_EXTENSIONS.has(path.extname(filePath).toLowerCase());
}

/**
 * Mengecek header container ISOBMFF (bytes 4..12) untuk mendeteksi gambar HEIC/HEIF.
 * @param {Buffer} buffer
 */
export function isHeicBuffer(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) {
    return false;
  }
  const boxType = buffer.subarray(4, 8).toString('ascii');
  if (boxType !== 'ftyp') {
    return false;
  }
  const majorBrand = buffer.subarray(8, 12).toString('ascii').replace(/\0/g, ' ').trim();
  return HEIC_BRANDS.has(majorBrand);
}

/**
 * Mengonversi buffer foto (JPG, JPEG, PNG, HEIC/HEIF, WebP, AVIF, TIFF)
 * menjadi buffer WebP teroptimasi dengan orientasi yang benar.
 *
 * @param {Buffer} inputBuffer
 * @param {{ maxDimension?: number, quality?: number }} [options]
 * @returns {Promise<Buffer>}
 */
export async function convertPhotoToWebpBuffer(inputBuffer, options = {}) {
  const { maxDimension = 1600, quality = 80 } = options;

  let pipeline;
  if (isHeicBuffer(inputBuffer)) {
    const { width, height, data } = await decodeHeic({ buffer: inputBuffer });
    const rawBuffer = Buffer.from(data.buffer, data.byteOffset, data.byteLength);
    pipeline = sharp(rawBuffer, {
      raw: {
        width,
        height,
        channels: 4,
      },
    });
  } else {
    // Pertahankan orientasi EXIF dari kamera HP untuk JPG/JPEG/PNG/dll.
    pipeline = sharp(inputBuffer).rotate();
  }

  return pipeline
    .resize({
      width: maxDimension,
      height: maxDimension,
      fit: 'inside',
      withoutEnlargement: true,
    })
    .webp({ quality, effort: 5 })
    .toBuffer();
}
