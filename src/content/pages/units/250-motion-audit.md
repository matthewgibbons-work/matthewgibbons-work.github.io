---
title: "Motion and an accessibility audit"
description: "Transitions and animations that explain rather than decorate and calm down when asked, then an audit of a page with the tools and your own hands."
courses: [dight250]
ready: true # model build passed Dec 1
session: 12
date: 2026-12-02
sticky_assignments: true # experiment 6, kept Nov 13 (PLAN.md, "Experiments")
---

# Motion and an accessibility audit

<details>
<summary>Key takeaways</summary>

- **Motion should explain, not decorate.** Use it to help someone notice or understand something, like what's new or which card they're on.
- **Keep it short, and move things with `transform` and `opacity`.** 100–300ms; animating `width`, `height`, `padding`, or `margin` shoves the text around it.
- **Nothing loops forever or flashes.** Motion that lasts more than five seconds needs a way to pause it (WCAG 2.2.2), so avoid `infinite`.
- **Hover and focus go together.** Whatever happens on `:hover` also happens on `:focus-visible`, and focus is always visible.
- **Add movement inside `@media (prefers-reduced-motion: no-preference)`,** so anyone who asks for less gets less. Reduce isn't none: a quick fade is fine.
- **An audit is the tools plus your hands.** The validator and axe find some problems; the keyboard, 200% zoom, 320px, contrast checks, and a screen reader find the rest.
- **Today's Spark puts it to work.** S11 audits a page that looks finished and isn't, fixes at least six problems, and replaces its endless animation with one bit of motion that has a reason.

</details>

## Transitions

A transition animates a change between two states, like a link's color on hover:

```css
a {
  transition: background-color 150ms ease-out;
}

a:hover,
a:focus-visible {
  background-color: var(--highlight);
}
```

- Keep it short: 100–300ms. Longer feels slow on the tenth click.
- Animate `opacity`, `color`, and `transform`. Animating `width`, `height`, or `top` makes the text around it jump.
- Whatever happens on `:hover` should also happen on `:focus-visible`, or keyboard users miss it.
- Use motion to explain something (where a thing came from, that a click worked), not to decorate.

## Animations

`@keyframes` describes a sequence, and `animation` plays it:

```css
@keyframes pop-in {
  from { opacity: 0; transform: scale(0.9); }
  to   { opacity: 1; transform: scale(1); }
}

.badge {
  animation: pop-in 300ms ease-out;
}
```

Two hard rules. Anything that moves on its own for more than five seconds needs a way to pause it, so avoid `infinite` (WCAG 2.2.2). And nothing may flash more than three times a second (2.3.1), which can trigger seizures.

## Reduced motion

Some people get dizzy, nauseous, or distracted from movement on screen, especially sliding, zooming, spinning, and parallax. They can ask for less in their device settings, and `prefers-reduced-motion` tells your CSS. The cleanest pattern adds motion only for people who haven't asked to reduce it:

```css
@media (prefers-reduced-motion: no-preference) {
  .badge {
    animation: pop-in 300ms ease-out;
  }
}
```

"Reduce" doesn't have to mean "none": a quick fade instead of a slide is usually fine, and a short color change on hover isn't movement at all, so it can stay. Test it in DevTools → **Rendering** → **Emulate CSS media feature prefers-reduced-motion**.

## The audit

Your Feedback checks run the validator and axe on every push. Automated tools are fast and never get bored, but they find only a minority of real problems: axe can tell that an image has `alt` text, not that the text is right. The rest is up to you, in this order:

1. **The Feedback checks:** both tables ✅ on every page.
2. **Keyboard only:** Tab through every page. Can you reach and use everything? Can you always see where you are? Does focus move in the order you see?
3. **200% zoom and 320px:** nothing overlapping, cut off, or scrolling sideways.
4. **Contrast spot checks:** text, focus outlines, and field borders, in every color mode you support.
5. **A two-minute screen-reader pass:** VoiceOver (Cmd + F5 on a Mac) or NVDA on Windows. Listen to the headings, the links, and one form. Does it make sense without the screen?
6. **What it's for:** does the page do its job, for the people it's for? On your Final Project, that's your intent brief and the person you named.

<figure class="diagram">
<svg class="d-wide" viewBox="0 0 640 312" role="img" aria-labelledby="audit-wide-title">
<title id="audit-wide-title">What each check catches. Automatic, in your Feedback checks: the validator finds broken HTML but misses a page built entirely of divs; axe finds contrast and missing labels and alt, but can't tell whether the alt is right. By hand: the keyboard finds unreachable controls, hidden focus, and odd focus order; 200% zoom and 320px find overlap, cut-off text, and sideways scrolling; a screen reader finds names, questions, and reading order as heard; and you check whether the site does what your intent brief says.</title>
<text class="d-muted" x="20" y="20">Automatic: your Feedback checks</text>
<rect class="d-box" x="20" y="30" width="150" height="36" rx="5" />
<text x="95" y="53" text-anchor="middle">Validator</text>
<text x="186" y="53">Broken HTML. Misses: a page built entirely of divs.</text>
<rect class="d-box" x="20" y="72" width="150" height="36" rx="5" />
<text x="95" y="95" text-anchor="middle">axe</text>
<text x="186" y="95">Contrast, missing labels and alt. Misses: is the alt right?</text>
<text class="d-muted" x="20" y="134">By hand</text>
<rect class="d-box" x="20" y="144" width="150" height="36" rx="5" />
<text x="95" y="167" text-anchor="middle">Keyboard</text>
<text x="186" y="167">Unreachable controls, hidden focus, odd focus order.</text>
<rect class="d-box" x="20" y="186" width="150" height="36" rx="5" />
<text x="95" y="209" text-anchor="middle">200% and 320px</text>
<text x="186" y="209">Overlap, cut-off text, sideways scrolling.</text>
<rect class="d-box" x="20" y="228" width="150" height="36" rx="5" />
<text x="95" y="251" text-anchor="middle">Screen reader</text>
<text x="186" y="251">Names, questions, and reading order, as heard.</text>
<rect class="d-key" x="20" y="270" width="150" height="36" rx="5" />
<text x="95" y="293" text-anchor="middle">You</text>
<text x="186" y="293">Does it do what your intent brief says?</text>
</svg>
<svg class="d-narrow" viewBox="0 0 280 530" role="img" aria-labelledby="audit-narrow-title">
<title id="audit-narrow-title">What each check catches. Automatic, in your Feedback checks: the validator finds broken HTML but misses a page built entirely of divs; axe finds contrast and missing labels and alt, but can't tell whether the alt is right. By hand: the keyboard finds unreachable controls, hidden focus, and odd focus order; 200% zoom and 320px find overlap, cut-off text, and sideways scrolling; a screen reader finds names, questions, and reading order as heard; and you check whether the site does what your intent brief says.</title>
<text class="d-muted" x="4" y="16">Automatic: your Feedback checks</text>
<rect class="d-box" x="4" y="24" width="272" height="66" rx="5" />
<text x="16" y="44">Validator</text>
<text class="d-muted" x="16" y="64">Broken HTML.</text>
<text class="d-muted" x="16" y="82">Misses: a page of divs.</text>
<rect class="d-box" x="4" y="96" width="272" height="66" rx="5" />
<text x="16" y="116">axe</text>
<text class="d-muted" x="16" y="136">Contrast, missing labels, alt.</text>
<text class="d-muted" x="16" y="154">Misses: is the alt right?</text>
<text class="d-muted" x="4" y="186">By hand</text>
<rect class="d-box" x="4" y="194" width="272" height="66" rx="5" />
<text x="16" y="214">Keyboard</text>
<text class="d-muted" x="16" y="234">Unreachable controls,</text>
<text class="d-muted" x="16" y="252">hidden focus, odd order.</text>
<rect class="d-box" x="4" y="266" width="272" height="66" rx="5" />
<text x="16" y="286">200% and 320px</text>
<text class="d-muted" x="16" y="306">Overlap, cut-off text,</text>
<text class="d-muted" x="16" y="324">sideways scrolling.</text>
<rect class="d-box" x="4" y="338" width="272" height="66" rx="5" />
<text x="16" y="358">Screen reader</text>
<text class="d-muted" x="16" y="378">Names, questions, and</text>
<text class="d-muted" x="16" y="396">reading order, as heard.</text>
<rect class="d-key" x="4" y="410" width="272" height="66" rx="5" />
<text x="16" y="430">You</text>
<text class="d-muted" x="16" y="450">Does it do what your</text>
<text class="d-muted" x="16" y="468">intent brief says?</text>
</svg>
<figcaption>Each check finds different problems. The automatic two run on every push; the rest need your hands, ears, and judgment.</figcaption>
</figure>

## At a glance

The properties and rules on this page in one place.

| Property or rule | Goes on | Example | What it does |
| --- | --- | --- | --- |
| `transition` | the element that changes | `transition: transform 150ms ease-out;` | Animates a change between two states (like hover), over the time you give it |
| `transform` | any element | `transform: translateY(-4px);` | Moves, scales, or rotates it without moving anything around it |
| `opacity` | any element | `opacity: 0;` | See-through (0) to solid (1); fades are made of it |
| `@keyframes` | its own rule | `@keyframes pop-in { from { … } to { … } }` | A named sequence of steps |
| `animation` | the element that moves | `animation: pop-in 300ms ease-out;` | Plays a `@keyframes` sequence: once, unless you say otherwise |
| `infinite` | in `animation` | `animation: wobble 0.6s infinite;` | Plays it forever. **Avoid it:** over five seconds needs a pause (WCAG 2.2.2) |
| `:hover`, `:focus-visible` | together, in one rule | `.toy:hover, .toy:focus-visible { … }` | The same effect for the mouse and the keyboard |
| `@media (prefers-reduced-motion: no-preference)` | around your motion | `@media (prefers-reduced-motion: no-preference) { .new { animation: … } }` | Motion only for people who haven't asked to reduce it |
| `@media (prefers-reduced-motion: reduce)` | around a calmer version | `@media (prefers-reduced-motion: reduce) { .new { animation: fade-in 200ms; } }` | What people who asked for less get instead: a fade, or nothing |
| DevTools → Rendering | the browser | Emulate CSS media feature `prefers-reduced-motion` | Test reduced motion without changing your computer's settings |

## Live demo

The whole class, one page: I change the CSS, you call what happens next. The sandbox is the Maple Street Toy Library's "New this week" page, for families picking something to borrow. Its New badge wobbles forever; hover a card and it grows over a whole second, shoving its words and the row below it around; and `a:focus { outline: none; }` hides where the keyboard is. [Open the Toy library sandbox](/sandbox/250-s12/index.html) in your browser, or <a href="/sandbox/250-s12/index.html" download="toy-library.html">download it</a> to edit your own copy in VS Code (it's one file, with its CSS in the `<style>`). The slides fold the page's layout and colors, which never change, so you see only the motion. A slide's preview doesn't follow your reduced-motion setting; in your copy, use DevTools → **Rendering** → **Emulate CSS media feature prefers-reduced-motion**.

<div data-slides="250-s12"><p>The slides need JavaScript. Every step is in the demo script below.</p></div>

<details>
<summary>Demo script</summary>

Each step changes the motion rules at the end of the `<style>`, and says what to look for.

1. **Motion that decorates.** The badge has `animation: wobble 0.6s ease-in-out infinite;`, and the cards have `transition: padding 1s;` with `.toy:hover { padding: 1.5rem; }`. Hover a card: it swells slowly, its words move, and the row below shifts. Press Tab: no outline anywhere, because of `a:focus { outline: none; }`.

2. **Once, with a reason.** Replace the wobble with a pop-in that plays once:

   ```css
   @keyframes pop-in {
     from { opacity: 0; transform: scale(0.6); }
     to { opacity: 1; transform: scale(1); }
   }

   .new {
     animation: pop-in 300ms ease-out;
   }
   ```

   Reload: the badge pops in to say "this is new", then stays still.

3. **Move it with `transform`, quickly.**

   ```css
   .toy {
     transition: transform 150ms ease-out, box-shadow 150ms ease-out;
   }

   .toy:hover {
     transform: translateY(-4px);
     box-shadow: 0 4px 0 #1d4e89;
   }
   ```

   The card lifts 4px and nothing around it moves.

4. **Focus gets it too.** Make the rule `.toy:hover, .toy:focus-visible`, delete `a:focus { outline: none; }`, and add:

   ```css
   .toy:focus-visible {
     outline: 3px solid #b3261e;
     outline-offset: 3px;
   }
   ```

   Press Tab: each card lifts as it gets focus, with an outline you can see.

5. **Only for people who haven't asked to reduce it.** The shadow and outline stay where they are. The movement goes inside the media query:

   ```css
   @media (prefers-reduced-motion: no-preference) {
     .new {
       animation: pop-in 300ms ease-out;
     }

     .toy {
       transition: transform 150ms ease-out, box-shadow 150ms ease-out;
     }

     .toy:hover,
     .toy:focus-visible {
       transform: translateY(-4px);
     }
   }
   ```

   In DevTools → Rendering, emulate `prefers-reduced-motion: reduce`: the badge appears without popping, and a hovered card gets its shadow without lifting.

6. **Reduce isn't none.** A calmer version for people who asked for less:

   ```css
   @keyframes fade-in {
     from { opacity: 0; }
     to { opacity: 1; }
   }

   @media (prefers-reduced-motion: reduce) {
     .new {
       animation: fade-in 200ms ease-out;
     }
   }
   ```

   With reduce emulated, reload: the badge fades in. A fade isn't movement, and it still says "new".

</details>

**On your own:** in your copy of the sandbox (a few minutes each):

- Change the card transition to `1s`, then `50ms`. Hover back and forth across all three cards. Which feels slow by the third card, and which can you barely see?
- Give the badge `animation-iteration-count: 3;` inside the `no-preference` block. Is that still a problem for WCAG 2.2.2? Why, or why not?
- Make a hovered or focused card's border change color with a 150ms transition, outside the media query. Should it stop for reduced motion?

## Links

- MDN: [Using CSS transitions](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Transitions/Using), [`transition`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition), [Using CSS animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Animations/Using), [`@keyframes`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@keyframes), [`transform`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transform), [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion)
- WCAG: [Understanding 2.2.2 Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html), [Understanding 2.3.1 Three Flashes or Below Threshold](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html), [Understanding 2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
- Auditing: [W3C Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/), [WebAIM: Using VoiceOver](https://webaim.org/articles/voiceover/), [WebAIM WCAG checklist](https://webaim.org/standards/wcag/checklist), [Chrome DevTools: emulate CSS media features](https://developer.chrome.com/docs/devtools/rendering/emulate-css)
- Dig deeper: highlight the `@media (prefers-reduced-motion: no-preference)` rule in your copy of the sandbox and run [`/dig-deeper`](/250/skills/dig-deeper/). Answer its predict question before the reveal.
