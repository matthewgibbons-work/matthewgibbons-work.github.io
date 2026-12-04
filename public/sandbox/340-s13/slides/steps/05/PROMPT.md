<!-- slide:prompt -->
Build a Pokédex website in this empty folder, from scratch. Read this whole prompt before you start.

<!-- fold: Goal, constraints, files, acceptance criteria -->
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

## Acceptance criteria

1. `npm install`, `npm run build`, and `npm test` all succeed, with no errors or warnings in their output.
2. The home page lists all 151 Pokémon, Bulbasaur (#001) to Mew (#151), each with its artwork, number, name, and types, linking to its own page. The list is in the built HTML, so it shows with JavaScript turned off.
3. Every Pokémon has a page at pokemon/<id>/ for ids 1–151, made with getStaticPaths. It shows the artwork (alt text is the Pokémon's name), the name, the number as three digits (#025), its types, height in metres, weight in kilograms (PokéAPI gives decimetres and hectograms), and its six base stats, each as a labelled <meter> from 0 to 255 with its number beside it.
4. Names are written properly: Pikachu, not pikachu; and Nidoran♀, Nidoran♂, Mr. Mime, and Farfetch’d.
5. Every fetch checks response.ok and, if it fails, throws an error that names the URL, so the build fails with a clear message. Each URL is fetched at most once per build.
6. filter.js exports filterPokemon(pokemon, { query, type }) and typesIn(pokemon). The query matches any part of a name, ignoring case and spaces at either end, or a number ("25" and "#025" both find Pikachu). An empty query or type matches everything. typesIn returns each type once, in alphabetical order. At least three Vitest tests cover these, including a number search and a search with no matches.
7. The home page uses PokemonFilter.svelte with client:load. The island gets the list as a prop and never fetches. It has a search box and a type <select> ("All types" first), each with a visible <label>, and filtering updates as you type or choose, using filter.js.
8. A count, "Showing N of 151", sits in a role="status" element that's on the page from the first render, so screen readers announce each change. When nothing matches, the page says so and offers a button that clears the search and the type.
9. One layout on every page: a skip link, a header with the site name and a nav, main, and a footer crediting PokéAPI. The nav marks the current page with aria-current="page".
10. Every internal link and asset uses import.meta.env.BASE_URL, so nothing breaks under /dight340-pokedex/. A bad id, such as pokemon/152/, shows the 404 page.
11. It works with the keyboard alone, with a visible focus outline on everything you can reach. It's readable at 320px wide and at 200% zoom with no sideways scrolling, and text contrast is at least 4.5:1.
12. An axe DevTools scan of the home page, a Pokémon page, and the 404 page reports no violations.
13. deploy.yml builds and deploys to GitHub Pages (source: GitHub Actions) on every push to main and when run by hand.
<!-- /fold -->

## Don'ts

- Don't write content beyond the data: no descriptions, Pokédex entries, trivia, or about page. The words on the page are labels, the data, and the PokéAPI credit.
- Don't add pages, features, or files beyond the lists above: no dark mode toggle, favourites, sorting, pagination, or previous/next links.
- Don't add dependencies: no CSS frameworks, UI libraries, icon sets, web fonts, or other frameworks. Write the CSS yourself.
- Don't fetch anything in the browser, and don't hard-code Pokémon data in the code; it all comes from PokéAPI at build time.
- Don't commit or push. When you're done, list each acceptance criterion and say how you checked it, or that you couldn't.
<!-- /slide:prompt -->
