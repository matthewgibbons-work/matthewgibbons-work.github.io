// Astro settings: a static site with Svelte islands, served from /dight340-pokedex/ on GitHub Pages.
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';

export default defineConfig({
  site: 'https://matthewgibbons-work.github.io',
  // `npm run dev` overrides this with --base / so the dev server works at the root.
  base: '/dight340-pokedex/',
  // Every page is a folder (pokemon/25/), so every link ends with a slash.
  trailingSlash: 'always',
  output: 'static',
  integrations: [svelte()],
});
