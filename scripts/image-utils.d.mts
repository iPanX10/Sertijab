export const SUPPORTED_PHOTO_EXTENSIONS: Set<string>;
export const HEIC_EXTENSIONS: Set<string>;

export function isSupportedPhotoExtension(filePath: string): boolean;
export function isHeicExtension(filePath: string): boolean;
export function isHeicBuffer(buffer: Buffer): boolean;
export function convertPhotoToWebpBuffer(
  inputBuffer: Buffer,
  options?: { maxDimension?: number; quality?: number },
): Promise<Buffer>;
