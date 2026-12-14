import { defineConfig } from 'astro/config';

// Strona jest publikowana jako subdomena/katalog GitHub Pages: https://adrianmikigo-cloud.github.io/05M/
export default defineConfig({
  site: 'https://adrianmikigo-cloud.github.io',
  base: '/05M/',
  server: { host: '0.0.0.0' },
});
