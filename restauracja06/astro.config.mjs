import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://adrianmikigo-cloud.github.io',
  base: '/05M/',
  output: 'static',
  build: { assets: '_astro' },
  vite: { server: { allowedHosts: true } },
});
