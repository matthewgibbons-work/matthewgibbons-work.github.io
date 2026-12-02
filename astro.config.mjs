// @ts-check
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

// Dev only: serve a folder's index.html under /sandbox/, as Pages and `astro preview` do.
// Without it, a link inside a 340 code-slide preview (…/preview/02/berries/pecha/) gets the
// site's 404 page in `npm run dev`. The build never runs this; production is unchanged.
const publicDir = fileURLToPath(new URL('./public/', import.meta.url));
const sandboxFolderIndex = {
  name: 'sandbox-folder-index',
  apply: /** @type {const} */ ('serve'),
  /** @param {import('vite').ViteDevServer} server */
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const [path, query] = (req.url ?? '').split('?');
      if (path.startsWith('/sandbox/') && path.endsWith('/')) {
        const file = decodeURIComponent(path) + 'index.html';
        if (!file.includes('..') && existsSync(publicDir + file.slice(1))) {
          req.url = file + (query ? `?${query}` : '');
        }
      }
      next();
    });
  },
};

// User site: served from the root, so no `base`.
// Root-relative links (/downloads/…, /250/…) work as written.
export default defineConfig({
  site: 'https://matthewgibbons-work.github.io',
  // Links with or without a trailing slash both work; Pages serves both forms.
  trailingSlash: 'ignore',
  // No Shiki for code blocks: they use the site's own contrast-checked colours. (Code slides
  // are highlighted at sync time by scripts/decks.mjs, with a theme built from those colours.)
  markdown: { syntaxHighlight: false },
  // Keep source whitespace: compression drops the space before an inline tag
  // that starts a new line ("Write it\n<em>before</em>" → "Write it<em>before</em>").
  compressHTML: false,
  vite: { plugins: [sandboxFolderIndex] },
  // Prompts became skills (Oct 19): /prompts/ URLs move to /skills/. The Start prompt
  // lives only on Spark 1 now, so its old URLs go there.
  redirects: {
    // "Spark 0" became Spark 1 (Oct 27): the old setup-guide URLs move.
    '/spark-0': '/spark-1/',
    '/250/spark-0': '/250/spark-1/',
    '/340/spark-0': '/340/spark-1/',
    '/prompts': '/skills/',
    '/prompts/dig-deeper': '/skills/dig-deeper/',
    '/prompts/check': '/skills/check/',
    '/prompts/start-250': '/250/spark-1/',
    '/prompts/start-340': '/340/spark-1/',
    '/250/prompts': '/250/skills/',
    '/250/prompts/start': '/250/spark-1/',
    '/250/prompts/dig-deeper': '/250/skills/dig-deeper/',
    '/250/prompts/check': '/250/skills/check/',
    '/340/prompts': '/340/skills/',
    '/340/prompts/start': '/340/spark-1/',
    '/340/prompts/dig-deeper': '/340/skills/dig-deeper/',
    '/340/prompts/check': '/340/skills/check/',
  },
});
