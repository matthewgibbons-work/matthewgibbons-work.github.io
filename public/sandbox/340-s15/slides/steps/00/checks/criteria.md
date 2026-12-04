<!-- slide:file -->
# 2. Every criterion, one at a time

| # | Criterion | How we checked | |
| --- | --- | --- | --- |
| 1 | install, build, test, no warnings | ran them fresh | ✓ |
| 2 | all 151 in the HTML | counted names in `dist/index.html`: 151 | ✓ |
| 3 | a page per id, units, six meters | read `pokemon/25/`; 0.4 m, 6 kg | ✓ |
| 4 | Nidoran♀, Mr. Mime, Farfetch’d | read the built list | ✓ |
| 5 | `response.ok`, each URL once | counted fetches in a build: 326 URLs, 326 fetches | ✓ |
| 6 | `filter.js` and its tests | read them; ran them | ✓ … |
| 7 | the island, `client:load`, labels | read it; used it | ✓ |
| 8 | count in `role="status"`, empty state | read it; searched `zzz` | ✓ |
| 9 | layout, skip link, `aria-current` | read it; tabbed | ✓ |
| 10 | `BASE_URL`; `pokemon/152/` is a 404 | every `href`; got a 404 | ✓ |
| 11 | keyboard, 320px, 200%, contrast | tried each | ✓ |
| 12 | axe DevTools: no violations | axe-core in the page: 0. The extension: now, live | … |
| 13 | deploys on push | the Actions run | live |

The agent said all thirteen pass. Its word isn't a check: these are ours.
<!-- /slide:file -->
