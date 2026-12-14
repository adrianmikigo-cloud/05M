import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://adrianmikigo-cloud.github.io/05M/
export default defineConfig({
  site: 'https://adrianmikigo-cloud.github.io',
  base: '/05M',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});
