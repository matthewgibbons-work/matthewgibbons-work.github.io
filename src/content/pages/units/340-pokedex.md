---
title: "Prompt, build, verify: Pokédex"
description: "How a good prompt for an agent-built project gets written, layer by layer, and how to verify what comes back: a whole Pokédex, built from one prompt and checked against it."
courses: [dight340]
ready: false # Matthew flips it once he has reviewed the queue (plans/2026-12-final-week-review-340.md)
session: 13
date: 2026-12-07
---

# Prompt, build, verify: Pokédex

<details>
<summary>Key takeaways</summary>

- **A one-line prompt gets a guess.** The agent fills every gap with what it knows best, and the result can look polished and still be wrong for you.
- **A good prompt has layers:** the goal (who it's for), constraints (tech, versions, what it can't use), files (named, so the output is predictable), acceptance criteria (each one a check you could run), and don'ts (agents add things).
- **The acceptance criteria are the verification plan.** Write them so someone else could check each one without asking you.
- **Verify in order:** it runs; every criterion, one at a time; read each file; ask the agent to explain the line you understand least, then check the explanation; find one real flaw and fix it.
- **The agent's "all criteria pass" is a claim, not a check.** Tests pass for the cases someone wrote; the flaw is usually where two criteria meet.
- **Fixes are their own commits,** so the history shows what the agent made and what you changed. Sometimes the flaw is in the prompt.

</details>

Today is one build in two parts. First, how the prompt for a whole Pokédex gets written, starting from the line most of us would type. Then, what we did to check the site it built. Both prompts were run before class, cold: a new Claude Code session in an empty folder, with nothing but the prompt. Nothing was planted. The flaw in part two is the one verification actually found.

## At a glance

| Layer or step | What it is | Why |
| --- | --- | --- |
| **Goal** | Who the site is for, and what they come away with | The agent can't guess the audience |
| **Constraints** | Exact versions, the only dependencies, where data comes from, the base path, an accessibility floor | Stops it reaching for what it knows best |
| **Files** | Every file, named, with its job | The output is predictable, and you know what you'll review |
| **Acceptance criteria** | Numbered, checkable statements | This is what verification checks against |
| **Don'ts** | Content, pages, features, and dependencies that are out | Agents add things; say what's out |
| 1. It runs | Fresh install, tests, build, the built site, the live site | Nothing else matters if it doesn't |
| 2. Every criterion | One at a time, against `PROMPT.md` | "Looks right" isn't a check |
| 3. Read each file | What it does and why it's there | You own what you ship |
| 4. Ask it to explain | The line you'd least be able to explain, then check the answer | Explanations can be wrong too |
| 5. One real flaw | Found, fixed in its own commit, with a test | There's always one; finding it is the skill |

## Building the prompt

<div data-slides="340-s13"><p>The slides need JavaScript. Every step is in the script below.</p></div>

<details>
<summary>Deck 1 script</summary>

1. **The prompt most of us write first.** `Build a Pokédex website with Astro.` Run cold in Claude Code, in an empty folder, it came back with a whole site, and it looks good.
2. **It guessed, generously.** TypeScript, no Svelte, no tests, no deploy. It added type pages, sorting, evolution chains, abilities, and Pokédex text from the API. An axe scan finds 177 colour-contrast failures on its home page. It committed on its own. None of that is wrong in general; all of it is a guess, because the one line didn't say.
3. **Goal.** A fan who wants to look up one of the original 151 quickly, and a student who should be able to follow every file. "Prefer plain, readable code over clever code" is part of the goal.
4. **Constraints.** Astro 7.4.13, Svelte 5.57.3 through `@astrojs/svelte` 9.1.6, and Vitest 4.1.12, pinned, and the only four dependencies. Plain JavaScript. PokéAPI at build time, never in the browser. The GitHub Pages base path. WCAG 2.2 AA.
5. **Files.** Twelve, each with its job: the data module, the pure filter and its tests, the layout, the island, three pages, the deploy workflow, and a README. "Create exactly these" comes back in part two.
6. **Acceptance criteria.** Thirteen numbered checks, from "`npm install`, `npm run build`, and `npm test` succeed with no warnings" to "a bad id, such as `pokemon/152/`, shows the 404 page". Each one is something you could test without asking anyone.
7. **Don'ts.** No content beyond the data, no extra pages or features, no added dependencies, no fetching in the browser, no hard-coded data. The last one: don't commit, and say how you checked each criterion.
8. **What came back.** The final prompt, run cold the same way: exactly the twelve files, and a report that every criterion passes. That's its claim.

</details>

## The project

- **The live site:** [matthewgibbons-work.github.io/dight340-pokedex](https://matthewgibbons-work.github.io/dight340-pokedex/)
- **The repo:** [github.com/matthewgibbons-work/dight340-pokedex](https://github.com/matthewgibbons-work/dight340-pokedex). The [history](https://github.com/matthewgibbons-work/dight340-pokedex/commits/main/) has three commits: what the agent made, the fix verification found, and a `.gitignore`.
- **The prompt:** [`PROMPT.md`](https://github.com/matthewgibbons-work/dight340-pokedex/blob/main/PROMPT.md), exactly as the agent got it. It's plain text with nothing Claude Code-specific, so it works pasted into another agent too.

## Verifying it

<div data-slides="340-s15"><p>The slides need JavaScript. Every step is in the script below.</p></div>

<details>
<summary>Deck 2 script</summary>

1. **It runs.** `npm ci`, then `npm test` (8 passed) and `npm run build` (153 pages, no warnings). The built site under `/dight340-pokedex/` loads with no console errors. Then the live site, and the green run in the repo's Actions tab.
2. **Every criterion, one at a time.** Against `PROMPT.md`. We counted 151 names in the built HTML, read the 404 at `pokemon/152/`, checked every link carries the base path, and counted the build's requests to PokéAPI: 326 URLs, each fetched once.
3. **Read each file: the fetch.** `download()` turns a network failure and a bad status into an error that names the URL, so a failed build says which request broke.
4. **Read each file: the island.** The count, "Showing N of 151", is in a `role="status"` element from the first render, so screen readers announce each change. The island gets the list as a prop and never fetches. Clear puts focus back in the search box.
5. **The tests.** `npx vitest run`: eight green. They prove the cases someone wrote, and nothing else.
6. **Accessibility.** axe in the page: no violations on any kind of page. Then the axe DevTools extension on the live site, then what axe can't check: the count announced in VoiceOver, focus visible all the way through, 200% zoom.
7. **Dependencies.** `npm ls --depth=0`: the four the prompt named, at its versions. Each is a real package from the project you'd expect. The lock file pins the other 231.
8. **Ask the agent to explain.** The line we'd least be able to explain: `cache.set(url, download(url))`. Why cache the promise and not the JSON? Its answer: the build starts all 151 at once, and they share type and stat URLs, so caching the promise makes them all wait on one download. Caching the JSON would fetch the same URL many times, and the data would still look right. Our fetch count agrees.
9. **Find one real flaw.** Type `farfetch'd`, with the apostrophe your keyboard makes: "Showing 0 of 151". PokéAPI's name uses a curly ’. Criterion 4 (names written properly) and criterion 6 (search any part of a name) each pass; together they fail, and no test tried it.
10. **The fix, in its own commit.** A small `simplify()` makes both apostrophes the same before comparing.
11. **And a test.** It fails without the fix and passes with it: nine green.
12. **One more, and it's the prompt's fault.** No `.gitignore`, because the prompt said "create exactly these" files. Fixed in its own commit, and the next version of the prompt names it.

</details>

## Links

- The project: the [live site](https://matthewgibbons-work.github.io/dight340-pokedex/), the [repo](https://github.com/matthewgibbons-work/dight340-pokedex), and its [`PROMPT.md`](https://github.com/matthewgibbons-work/dight340-pokedex/blob/main/PROMPT.md)
- [PokéAPI documentation](https://pokeapi.co/v2/): the data, and why the names come from each species
- Astro: [`getStaticPaths`](https://docs.astro.build/en/reference/routing-reference/#getstaticpaths), [Deploy to GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
- [Vitest: Getting started](https://vitest.dev/guide/)
- [axe DevTools browser extension](https://www.deque.com/axe/devtools/), free
