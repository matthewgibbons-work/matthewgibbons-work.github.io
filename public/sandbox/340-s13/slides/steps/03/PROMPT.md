<!-- slide:prompt -->
Build a Pokédex website in this empty folder, from scratch. Read this whole prompt before you start.

## Goal

The site is for a fan who wants to look up one of the original 151 Pokémon quickly: find it by name, number, or type, then see its types, size, and base stats. It's also a teaching example, so a student reading the code should be able to follow every file. Prefer plain, readable code over clever code.

## Constraints

- Astro 7.4.13 with static output, Svelte 5.57.3 (runes) through @astrojs/svelte 9.1.6, and Vitest 4.1.12. Pin these exact versions in package.json. These four are the only dependencies.
- Plain JavaScript, not TypeScript. Node 24.
- All Pokémon data comes from PokéAPI (https://pokeapi.co/api/v2, no key), fetched when the site is built, never in the browser. Artwork is PokéAPI's official artwork image.
- The site deploys to GitHub Pages at https://matthewgibbons-work.github.io/dight340-pokedex/, so it lives under the base path /dight340-pokedex/. It must also work at / in `npm run dev`.
- Accessibility floor: WCAG 2.2 AA.

## Files

Create exactly these, with a one-line comment at the top of each code file saying what it's for:

- package.json, with the scripts dev, build, preview, and test (test runs `vitest run`)
- astro.config.mjs
- src/lib/pokeapi.js: every PokéAPI fetch, and shaping the responses into what the pages need
- src/lib/filter.js: the search and type filter, as pure functions
- src/lib/filter.test.js: the Vitest tests for filter.js
- src/layouts/Base.astro: the shared page layout
- src/components/PokemonFilter.svelte: the island with the search box, type filter, and list
- src/pages/index.astro: the list of all 151
- src/pages/pokemon/[id].astro: one page per Pokémon
- src/pages/404.astro: the not-found page
- .github/workflows/deploy.yml: build and deploy to GitHub Pages
- README.md: what the site is, and how to install, run, build, and test it
<!-- /slide:prompt -->
