import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { heicSupportPlugin } from './scripts/vite-heic-plugin.mjs';

export default defineConfig({
  plugins: [react(), tailwindcss(), heicSupportPlugin()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
});
