<!-- slide:file -->
# 1. It runs

```text
$ npm ci
added 235 packages

$ npm test
 Test Files  1 passed (1)
      Tests  8 passed (8)

$ npm run build
[build] 153 page(s) built in 3.24s
[build] Complete!
```

- No warnings from the build or the tests. (`npm ci` prints npm's own `install-scripts` notice for `fsevents`, a macOS file-watcher: npm, not the site.)
- `npm run preview`, opened at `/dight340-pokedex/`: the home page, a Pokémon page, and the 404 all load, with no console errors.
- Now the live site: open it, then the repo's **Actions** tab. Green?
<!-- /slide:file -->
