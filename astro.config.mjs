import { defineConfig } from 'astro/config';

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1];
const username = (process.env.GITHUB_REPOSITORY?.split('/')[0] ?? 'Nivan-Panghal').toLowerCase();
const isUserSite = repository?.endsWith('.github.io');

export default defineConfig({
  site: `https://${username}.github.io`,
  base: repository && !isUserSite ? `/${repository}` : '/',
  output: 'static',
});
