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
<!-- /slide:prompt -->
