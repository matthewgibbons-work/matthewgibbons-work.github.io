---
title: "Astro islands and client-side data"
description: "Svelte inside Astro, client: directives, build-time vs client-side data, and view transitions that respect reduced motion."
courses: [dight340]
ready: true # model build passed Dec 1
session: 12
date: 2026-12-02
sticky_assignments: true # experiment 6, kept Nov 13 (PLAN.md, "Experiments")
---

# Astro islands and client-side data

<details>
<summary>Key takeaways</summary>

- **An island is one interactive component in a page of static HTML.** Everything else on the page sends no JavaScript.
- **No `client:` directive, no island.** A Svelte component on an Astro page without one is rendered at build time: it looks right, and its buttons silently do nothing.
- **The directive says when it wakes up:** `client:load` straight away, `client:idle` once the page settles, `client:visible` when it scrolls into view.
- **Data has two places.** The same for everyone: fetch it at build time in the page's frontmatter and pass it in as props. Depends on what this person does: fetch it in the island, in the browser.
- **Only data crosses into an island.** Strings, numbers, arrays, plain objects; a function from the `.astro` page arrives as `null`.
- **`<ClientRouter />` makes page changes calm.** Its default fade isn't turned off for Reduce motion on its own, so add one CSS rule that stops it.
- **Today's Spark puts it to work.** S12 adds an island to your practice site's party page; your Final Project's milestone 4 is the island your intent brief planned.

</details>

## How it works

**Islands.** `npx astro add svelte` lets an Astro page use your Svelte components. With no directive, Astro renders the component to HTML at build time: it looks right, but it's a picture of a component. A **`client:` directive** makes it an island: Astro sends that component's JavaScript, and the browser **hydrates** it (attaches the Svelte code to the HTML that's already there). The directive says *when*:

- `client:load`: as soon as the page loads. For something people use straight away.
- `client:idle`: once the page has finished loading and the browser is idle. For things that can wait a moment.
- `client:visible`: when it scrolls into view. For things further down the page; nobody downloads what they never see.

Everything else on the page stays plain HTML, so a page with one small island ships one small script.

**Two places for data.** **At build time**, in the page's frontmatter: the same for every visitor, fetched once (a list of Pokémon). **In the browser**, inside the island: data that depends on what this person does (look up the name they typed). The page passes build-time data to the island as **props**, and only data crosses: strings, numbers, arrays, plain objects. A function passed from an `.astro` page arrives as `null`, with no warning; callbacks between Svelte components *inside* the island work as before.

**Hydration and transitions.** There's a moment between the HTML appearing and the island waking up when a button looks ready but does nothing; keep islands small, and use `client:load` for anything people reach for first. `<ClientRouter />` from `astro:transitions`, in your layout's `<head>`, animates between pages instead of reloading. An island starts fresh on each page unless you give it `transition:persist`. On a page with no `transition:` directives, the fade you see is the browser's default view transition, and Astro (7.4) adds no reduced-motion rule for it. So add one to your layout's styles, and the page changes stay still for anyone whose system asks for reduced motion:

```css
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none !important;
  }
}
```

<figure class="diagram">
<svg class="d-wide" viewBox="0 0 640 230" role="img" aria-labelledby="island-wide-title">
<title id="island-wide-title">A page that is mostly static HTML: a header and nav, a list of Pokémon fetched at build time, and a notes link, none of which send JavaScript. One region, the team planner, is a Svelte island with client:visible; it receives the Pokémon names as props from the page, sends its own JavaScript, and fetches more data in the browser when the person adds a Pokémon.</title>
<defs><marker id="arrow-wide" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="d-arrow" d="M0,0 L8,4 L0,8 z" /></marker></defs>
<rect class="d-box" x="150" y="8" width="320" height="214" rx="8" />
<text class="d-muted" x="160" y="28">first-twelve.astro, as the browser gets it</text>
<rect class="d-box" x="166" y="40" width="288" height="34" rx="4" />
<text x="310" y="62" text-anchor="middle">Header and nav: HTML only</text>
<rect class="d-box" x="166" y="82" width="288" height="44" rx="4" />
<text x="310" y="102" text-anchor="middle">Pokémon list: HTML only</text>
<text class="d-muted" x="310" y="119" text-anchor="middle">fetched once, at build time</text>
<rect class="d-key" x="166" y="134" width="288" height="78" rx="4" />
<text x="310" y="156" text-anchor="middle">Team planner: a Svelte island</text>
<text class="d-muted d-code" x="310" y="176" text-anchor="middle">client:visible</text>
<text class="d-muted" x="310" y="198" text-anchor="middle">its own JavaScript; fetches in the browser</text>
<text class="d-muted" x="140" y="96" text-anchor="end">frontmatter</text>
<text class="d-muted" x="140" y="114" text-anchor="end">fetch</text>
<line class="d-line" x1="144" y1="104" x2="164" y2="104" marker-end="url(#arrow-wide)" />
<text class="d-muted" x="140" y="166" text-anchor="end">names</text>
<text class="d-muted" x="140" y="184" text-anchor="end">as props</text>
<line class="d-line" x1="144" y1="174" x2="164" y2="174" marker-end="url(#arrow-wide)" />
<line class="d-line" x1="456" y1="173" x2="496" y2="173" marker-start="url(#arrow-wide)" marker-end="url(#arrow-wide)" />
<text class="d-muted" x="504" y="166">PokéAPI,</text>
<text class="d-muted" x="504" y="184">when you add one</text>
</svg>
<svg class="d-narrow" viewBox="0 0 300 330" role="img" aria-labelledby="island-narrow-title">
<title id="island-narrow-title">A page that is mostly static HTML: a header and nav, a list of Pokémon fetched at build time, and a notes link, none of which send JavaScript. One region, the team planner, is a Svelte island with client:visible; it receives the Pokémon names as props from the page, sends its own JavaScript, and fetches more data in the browser when the person adds a Pokémon.</title>
<rect class="d-box" x="4" y="4" width="292" height="320" rx="8" />
<text class="d-muted" x="14" y="24">the page, as the browser gets it</text>
<rect class="d-box" x="16" y="36" width="268" height="36" rx="4" />
<text x="150" y="59" text-anchor="middle">Header, nav: HTML only</text>
<rect class="d-box" x="16" y="80" width="268" height="60" rx="4" />
<text x="150" y="104" text-anchor="middle">Pokémon list: HTML only</text>
<text class="d-muted" x="150" y="126" text-anchor="middle">fetched at build time</text>
<rect class="d-key" x="16" y="148" width="268" height="164" rx="4" />
<text x="150" y="172" text-anchor="middle">Team planner island</text>
<text class="d-muted d-code" x="150" y="196" text-anchor="middle">client:visible</text>
<text class="d-muted" x="150" y="222" text-anchor="middle">gets names as props</text>
<text class="d-muted" x="150" y="246" text-anchor="middle">sends its own JavaScript</text>
<text class="d-muted" x="150" y="270" text-anchor="middle">fetches PokéAPI in the</text>
<text class="d-muted" x="150" y="290" text-anchor="middle">browser when you add one</text>
</svg>
<figcaption>Most of the page is HTML made at build time. Only the island sends JavaScript, wakes up when it's scrolled into view, and talks to PokéAPI from the browser.</figcaption>
</figure>

## At a glance

The syntax on this page in one place.

| Syntax | Example | What it does |
| --- | --- | --- |
| `npx astro add svelte` | run in the site's folder | Adds `@astrojs/svelte` to `astro.config.mjs`, so `.astro` pages can use `.svelte` components |
| Import a component | `import CurePicker from '../../components/CurePicker.svelte';` | In the page's frontmatter, like any Astro component |
| No directive | `<CurePicker berries={cures} />` | Rendered to HTML at build time; no JavaScript, so nothing responds |
| `client:load` | `<CurePicker berries={cures} client:load />` | An island that wakes up as soon as the page loads |
| `client:idle` | `<Planner client:idle />` | Wakes up once the page has loaded and the browser is idle |
| `client:visible` | `<BerryLookup client:visible />` | Wakes up when it scrolls into view; its script isn't loaded before then |
| Props from the page | `berries={cures}` | Build-time data handed to the island: strings, numbers, arrays, plain objects. A function arrives as `null` |
| `fetch` in the island | `` await fetch(`https://pokeapi.co/api/v2/berry/${id}`) `` | Data that depends on what this person does, fetched in their browser |
| `<astro-island>` | in View Source | The wrapper Astro adds around every island; no wrapper, no island |
| `<ClientRouter />` | `import { ClientRouter } from 'astro:transitions';` in the layout's `<head>` | Animated page changes instead of full reloads |
| `@media (prefers-reduced-motion: reduce)` | `::view-transition-group(*) { animation: none !important; }` | Stops the page-change fade for anyone who asks for reduced motion; Astro doesn't add it for you |
| `transition:persist` | `<Player client:load transition:persist />` | Keeps an island, and its state, across page changes |

## Live demo

The whole class, one site: we step through it on the projector, and you call each change before it appears. It's the Berry guide again, and a trainer at the counter asks, "My Pokémon is poisoned. Which berry?" The answer is in the guide, but you'd open every berry to find it, and a berry the guide doesn't cover isn't there at all. Each preview is that step's site, built once, and its islands really run: pick a cure, look up a berry.

<div data-slides="340-s12"><p>The slides need JavaScript. Every step is in the demo script below.</p></div>

<details>
<summary>Demo script</summary>

Each step says which file changes and what to look for in the preview.

1. **A trainer at the counter.** `src/pages/berries/index.astro` lists the four berries from the collection. The whole site is HTML made at build time, with no JavaScript at all. To find the berry for poison, you open them one by one.

2. **A Svelte component for it.** After `npx astro add svelte`, add `src/components/CurePicker.svelte`:

   ```svelte
   <script>
     let { berries } = $props();
     let need = $state('');
     const match = $derived(berries.find((berry) => berry.cures === need));
   </script>

   <label for="need">What does your Pokémon need curing of?</label>
   <select id="need" bind:value={need}>
     <option value="">Choose one</option>
     {#each berries as berry}
       <option value={berry.cures}>{berry.cures}</option>
     {/each}
   </select>
   <p aria-live="polite">
     {#if match}
       Carry a <a href={match.href}>{match.name}</a>.
     {/if}
   </p>
   ```

3. **On the page, with no directive.** In `index.astro`'s frontmatter, import it and turn the collection into plain data:

   ```astro
   const cures = berries.map((berry) => ({
     name: berry.data.name,
     cures: berry.data.cures,
     href: url(`berries/${berry.id}/`),
   }));
   ```

   Then place it above the list: `<CurePicker berries={cures} />`. Pick poison: nothing happens, and the console is empty. View Source shows the `<select>` and no `<astro-island>`.

4. **`client:load` wakes it up.** `<CurePicker berries={cures} client:load />`. Pick poison and "Carry a Pecha Berry" appears. It's `load` because it's the first thing a trainer reaches for.

5. **Data only the browser can fetch.** Add `src/components/BerryLookup.svelte`: a labelled box and a button. On submit it fetches `https://pokeapi.co/api/v2/berry/<name>`, with "Looking it up…", "PokéAPI has no berry called …", and "PokéAPI didn't answer" in an `aria-live` paragraph, then shows the berry's firmness, size, and growth time. The name someone types isn't known at build time, so this fetch belongs in the browser.

6. **`client:visible`, below the list.** Under a plain `<h2>Not in the guide?</h2>` and a line saying it needs JavaScript: `<BerryLookup client:visible />`. In DevTools → Network (filter JS), its script arrives only when you scroll to it. Try `oran`, then `banana`.

7. **Calm page changes.** In `src/layouts/Base.astro`, `import { ClientRouter } from 'astro:transitions';` and `<ClientRouter />` in the `<head>`. Click into a berry and back: the page fades instead of flashing, and the cure picker wakes up again on the way back.

</details>

**On your own:** in your own practice site, after S12 (a few minutes each):

- Change your island's directive to each of the other two in turn. With DevTools → Network open (filter JS), reload and scroll: when does its script arrive each time?
- Put `console.log('hello')` at the top of your island's `<script>`, run `npm run build`, then open the page. Does it print in the build, in the browser, or both? What does that tell you about where a component runs?
- Give your island `transition:persist`, change something in it, then go to another page and back. What's kept, and what happens without it?

## Links

- Astro: [Islands architecture](https://docs.astro.build/en/concepts/islands/), [Framework components](https://docs.astro.build/en/guides/framework-components/) (including what props can be passed), [Template directives: `client:`](https://docs.astro.build/en/reference/directives-reference/#client-directives), [`@astrojs/svelte`](https://docs.astro.build/en/guides/integrations-guide/svelte/), [View transitions](https://docs.astro.build/en/guides/view-transitions/) (`<ClientRouter />`, `transition:persist`, reduced motion)
- MDN: [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion), [View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API)
- Dig deeper: run [`/dig-deeper`](/340/skills/dig-deeper/) on the `client:` directive in your practice site's party page. Answer its predict question before the reveal.
