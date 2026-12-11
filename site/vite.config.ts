import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// The built page lands in dist/ at the repository root; build.mjs adds the
// static files beside it, and the GitHub Actions workflow publishes dist/.
// Images stay in the root img/ folder and are referenced by relative path.
export default defineConfig({
  plugins: [react()],
  base: './',
  publicDir: false,
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    assetsDir: 'assets',
    // keep the Hallmark stamp at the head of the stylesheet
    cssMinify: false,
  },
});
