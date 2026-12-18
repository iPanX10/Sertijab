import fs from 'node:fs/promises';
import path from 'node:path';
import {
  convertPhotoToWebpBuffer,
  isHeicExtension,
} from './image-utils.mjs';

async function collectFiles(dir) {
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    const files = [];
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        files.push(...(await collectFiles(fullPath)));
      } else if (entry.isFile()) {
        files.push(fullPath);
      }
    }
    return files;
  } catch (error) {
    if (error && error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function replaceHeicPathsInText(text, replacements) {
  let updated = text;
  for (const { pattern, replacement } of replacements) {
    updated = updated.replace(pattern, replacement);
  }
  return updated;
}

/**
 * Plugin Vite agar file `.heic`/`.heif` yang ditaruh langsung di `public/images/`
 * otomatis tampil di semua browser (saat `npm run dev` maupun `npm run build`).
 */
export function heicSupportPlugin() {
  let publicDir = '';
  let outDir = '';
  let base = '/';
  let isBuild = false;
  let heicPublicRelPaths = [];
  const devCache = new Map();

  return {
    name: 'heic-photo-support',

    configResolved(config) {
      publicDir = config.publicDir || '';
      outDir = path.resolve(config.root, config.build.outDir);
      base = config.base || '/';
      isBuild = config.command === 'build';
    },

    configureServer(server) {
      if (!publicDir) return;

      const resolvedPublicDir = path.resolve(publicDir);

      server.middlewares.use(async (req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          return next();
        }

        const rawUrlPath = (req.url || '').split('?')[0];
        let urlPath = rawUrlPath;
        if (base !== '/' && urlPath.startsWith(base)) {
          urlPath = '/' + urlPath.slice(base.length);
        }

        let decodedPath;
        try {
          decodedPath = decodeURIComponent(urlPath);
        } catch {
          return next();
        }

        if (!isHeicExtension(decodedPath)) {
          return next();
        }

        const relativePath = decodedPath.replace(/^\/+/, '');
        const targetFile = path.resolve(resolvedPublicDir, relativePath);
        if (!targetFile.startsWith(resolvedPublicDir + path.sep)) {
          return next();
        }

        try {
          const stat = await fs.stat(targetFile);
          if (!stat.isFile()) {
            return next();
          }

          const cached = devCache.get(targetFile);
          let webpBuffer;
          if (
            cached &&
            cached.mtimeMs === stat.mtimeMs &&
            cached.size === stat.size
          ) {
            webpBuffer = cached.buffer;
          } else {
            const inputBuffer = await fs.readFile(targetFile);
            webpBuffer = await convertPhotoToWebpBuffer(inputBuffer);
            devCache.set(targetFile, {
              mtimeMs: stat.mtimeMs,
              size: stat.size,
              buffer: webpBuffer,
            });
          }

          res.statusCode = 200;
          res.setHeader('Content-Type', 'image/webp');
          res.setHeader('Content-Length', webpBuffer.length);
          res.setHeader('Cache-Control', 'no-cache');
          if (req.method === 'HEAD') {
            res.end();
          } else {
            res.end(webpBuffer);
          }
        } catch (error) {
          if (error && error.code === 'ENOENT') {
            return next();
          }
          return next(error);
        }
      });
    },

    async buildStart() {
      heicPublicRelPaths = [];
      if (!isBuild || !publicDir) return;

      const files = await collectFiles(publicDir);
      for (const filePath of files) {
        if (isHeicExtension(filePath)) {
          const rel = path.relative(publicDir, filePath).split(path.sep).join('/');
          heicPublicRelPaths.push(rel);
        }
      }
    },

    generateBundle(_, bundle) {
      if (!isBuild || heicPublicRelPaths.length === 0) return;

      const replacements = [];
      for (const rel of heicPublicRelPaths) {
        const webpRel = rel.replace(/\.(heic|heif)$/i, '.webp');
        const variants = new Set([`/${rel}`, rel]);
        const encodedRel = encodeURI(rel);
        if (encodedRel !== rel) {
          variants.add(`/${encodedRel}`);
          variants.add(encodedRel);
        }

        for (const variant of variants) {
          const webpVariant = variant.replace(/\.(heic|heif)$/i, '.webp');
          replacements.push({
            pattern: new RegExp(
              `(['"\`\\(])${escapeRegExp(variant)}(['"\`\\)])`,
              'gi',
            ),
            replacement: `$1${webpVariant}$2`,
          });
        }
        // Fallback jika base tidak '/'
        if (base !== '/') {
          const normalizedBase = base.endsWith('/') ? base : `${base}/`;
          replacements.push({
            pattern: new RegExp(
              `(['"\`\\(])${escapeRegExp(normalizedBase + rel)}(['"\`\\)])`,
              'gi',
            ),
            replacement: `$1${normalizedBase}${webpRel}$2`,
          });
        }
      }

      for (const item of Object.values(bundle)) {
        if (item.type === 'chunk') {
          item.code = replaceHeicPathsInText(item.code, replacements);
        } else if (item.type === 'asset' && typeof item.source === 'string') {
          item.source = replaceHeicPathsInText(item.source, replacements);
        }
      }
    },

    async closeBundle() {
      if (!isBuild || !outDir) return;

      const outFiles = await collectFiles(outDir);
      const heicFiles = outFiles.filter((filePath) => isHeicExtension(filePath));

      for (const heicFile of heicFiles) {
        const webpFile = heicFile.replace(/\.(heic|heif)$/i, '.webp');
        const inputBuffer = await fs.readFile(heicFile);
        const webpBuffer = await convertPhotoToWebpBuffer(inputBuffer);
        await fs.writeFile(webpFile, webpBuffer);
        await fs.unlink(heicFile);

        const relWebp = path.relative(outDir, webpFile).split(path.sep).join('/');
        console.log(`✔ HEIC build -> dist/${relWebp}`);
      }
    },
  };
}
