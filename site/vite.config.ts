import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// The built page lands at the repository root, which GitHub Pages serves.
// Images stay in the root img/ folder and are referenced by relative path.
export default defineConfig({
  plugins: [react()],
  base: './',
  publicDir: false,
  build: {
    outDir: '..',
    emptyOutDir: false,
    assetsDir: 'assets',
    // keep the Hallmark stamp at the head of the stylesheet
    cssMinify: false,
  },
});
