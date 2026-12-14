import { defineConfig } from 'astro/config';

const isGitHubPagesBuild = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  site: 'https://adrianmikigo-cloud.github.io',
  base: isGitHubPagesBuild ? '/05M/wubbe' : '/',
  outDir: './dist',
  output: 'static',
  trailingSlash: 'always',
  vite: {
    server: {
      host: '0.0.0.0',
      allowedHosts: true,
    },
  },
});
