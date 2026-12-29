import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// « npm run build » : site à héberger (dossier dist/)
// « npm run build:preview » : aperçu en un seul fichier HTML (dossier dist-preview/)
export default defineConfig(({ mode }) =>
  mode === 'preview'
    ? {
        base: './',
        plugins: [react(), tailwindcss(), viteSingleFile()],
        build: { outDir: 'dist-preview', assetsInlineLimit: 100_000_000 },
      }
    : { plugins: [react(), tailwindcss()] },
);
