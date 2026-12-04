---
title: "Prompt, build, verify: Minimal Expression"
description: "How a good prompt for an agent-built site gets written, layer by layer, and how to check what comes back: a two-page Minimal Expression site, built from one prompt and verified against it."
courses: [dight250]
ready: true # flipped Dec 4 at Matthew's request
session: 13
date: 2026-12-07
---

# Prompt, build, verify: Minimal Expression

<details>
<summary>Key takeaways</summary>

- **A one-line prompt gets a guess.** The agent fills every gap with what it knows best, and the result can look calm and finished and still not be what you meant.
- **A good prompt has layers:** the goal (who it's for), constraints (what it can and can't use), files (named, so the output is predictable), the content (your words, so it invents none), acceptance criteria (each one a check you could run), and don'ts (agents add things).
- **The acceptance criteria are the verification plan.** Write them so someone else could check each one without asking you.
- **Verify in order:** it loads; every criterion, one at a time; read each file; ask the agent to explain the line you understand least, then check the explanation; find one real flaw and fix it.
- **The agent's "all criteria pass" is a claim, not a check.** Read its report: it may tell you what it skipped. The flaw is usually where two rules meet.
- **Fixes are their own commits,** so the history shows what the agent made and what you changed. Sometimes the flaw is in the prompt.

</details>

Today is one build in two parts. First, how the prompt for a small site gets written, starting from the line most of us would type. Then, what we did to check the site it built. Both prompts were run before class, cold: a new Claude Code session in an empty folder, with nothing but the prompt. The prompt is plain text, so it works the same pasted into Copilot's agent mode. Nothing was planted. The flaw in part two is the one verification actually found.

The site is based on **Minimal Expression**, an assignment past DIGHT 250 classes built as their final: define something from pop culture with as little as possible. Ours has a sound clip and a font on one page, and three shows, each four colors and a font, on the other.

## At a glance

| Layer or step | What it is | Why |
| --- | --- | --- |
| **Goal** | Who the site is for, and what they come away with | The agent can't guess the audience |
| **Constraints** | HTML and CSS only, relative paths, one stylesheet, four fonts, an accessibility floor | Stops it reaching for what it knows best |
| **Files** | Every file, named, with its job | The output is predictable, and you know what you'll review |
| **The content** | Every sentence, the shows, their colors and fonts | Your words are yours; it shouldn't invent any |
| **Acceptance criteria** | Numbered, checkable statements | This is what verification checks against |
| **Don'ts** | Content, pages, features, and tools that are out | Agents add things; say what's out |
| 1. It loads | Both pages, the fonts, the clip, the live site | Nothing else matters if it doesn't |
| 2. Every criterion | One at a time, against `PROMPT.md` | "Looks right" isn't a check |
| 3. Read each file | What it does and why it's there, plus the validator and axe | You own what you ship |
| 4. Ask it to explain | The line you'd least be able to explain, then check the answer | Explanations can be wrong too |
| 5. One real flaw | Found, fixed in its own commit, with a check | There's always one; finding it is the skill |

## Building the prompt

<div data-slides="250-s13"><p>The slides need JavaScript. Every step is in the script below.</p></div>

<details>
<summary>Deck 1 script</summary>

1. **The prompt most of us write first.** `Make me a website that defines Saturday-morning pop culture using minimal design.` We ran it in Claude Code, cold, in an empty folder; it works the same pasted into Copilot's agent mode. It came back with one calm, minimal page.
2. **It guessed.** It read "define" as a dictionary entry: a pronunciation, four numbered meanings, a schedule, a glossary, and a timeline that ends in 2014. Every word is invented. It names no shows, no palettes, and no fonts beyond Georgia. It added a JavaScript "Off air" countdown and a dark mode. axe finds 21 colour-contrast failures in light mode. None of that is wrong in general; all of it is a guess, because the one line didn't say.
3. **Goal.** A visitor who should see how much a clip, a palette, or a typeface says about a show on its own, and a student in their first web course who should be able to read every line. "Prefer plain, readable code over clever code" is part of the goal.
4. **Constraints.** HTML and CSS only: no JavaScript, no build step. Relative paths, because it lives on GitHub Pages. One stylesheet, mobile first. Exactly four Google Fonts. WCAG 2.2 AA.
5. **Files.** Five, each with its job, and leave the two files in `media/` alone. Name every file the repo needs, even `.gitignore`: an agent told "create exactly these" leaves out anything not listed.
6. **The content.** Every sentence on the site, the three shows, each color's role, name and hex value, and each font. The naive run invented all of its words; this one shouldn't invent any.
7. **Acceptance criteria.** Thirteen numbered checks, from "both pages pass the W3C validator" to "`style.css` has exactly one `@media` rule". Each one is something you could test without asking anyone.
8. **Don'ts.** No extra words, pages, or features; no JavaScript, frameworks, or images; don't touch the media. The last one: don't commit, and say how you checked each criterion.
9. **What came back.** The final prompt, run cold the same way: exactly the five files, the words as given, and the transcript on the page.
10. **And the second page.** Three cards, four colors and a font each. Its report says every criterion passes, with two caveats of its own. That's its claim.

</details>

## The project

- **The live site:** [matthewgibbons-work.github.io/dight250-minimal-expression](https://matthewgibbons-work.github.io/dight250-minimal-expression/)
- **The repo:** [github.com/matthewgibbons-work/dight250-minimal-expression](https://github.com/matthewgibbons-work/dight250-minimal-expression). The [history](https://github.com/matthewgibbons-work/dight250-minimal-expression/commits/main/) has two commits: what the agent made, and the fix verification found.
- **The prompt:** [`PROMPT.md`](https://github.com/matthewgibbons-work/dight250-minimal-expression/blob/main/PROMPT.md), exactly as the agent got it. It's plain text with nothing specific to one agent.

## Verifying it

<div data-slides="250-s15"><p>The slides need JavaScript. Every step is in the script below.</p></div>

<details>
<summary>Deck 2 script</summary>

1. **It loads.** Nothing to build: both pages load with no console errors, all four fonts load, and the clip plays (17 seconds). Then the live site.
2. **Every criterion, one at a time.** Against `PROMPT.md`. The agent said all thirteen pass. We found one that fails (3), one that passes with a "but" (9), and one to finish live (13, the axe DevTools extension).
3. **Read each file: the clip.** `preload="none"` and no `autoplay`, so nothing plays until you press play. The transcript sits right after the player as text, so anyone can read it, search it, or hear it in a screen reader.
4. **Read each file: the grid and the card.** `repeat(auto-fit, minmax(min(100%, 20rem), 1fr))` makes as many columns as fit, with no media query. Each card is a container, so its own width decides where its swatches go.
5. **Read each file: four colors and a font.** Each show is five custom properties on one class, and everything inside the card reads them with `var()`.
6. **Validator, axe, 320px, 200%.** Both pages: no validator messages, no axe violations, no sideways scrolling. What no tool can tell you: whether Creepster is readable on the small swatch labels.
7. **Ask the agent to explain.** We asked about the `auto-fit` line. A clear answer, and the right reason for `min(100%, …)`. One sentence was wrong: it said 200% zoom on a laptop makes the page 320px wide. 200% of 1280 is 640; it's 400% that gives 320.
8. **Passes, but is it what we meant?** The swatches move beside the words only when the page is 630 to 695px wide. Above that, `auto-fit` adds a second column and each card gets narrower. Criteria 8 and 9 each pass; together, you'd almost never see it. That's a gap in the prompt, not a bug.
9. **Find one real flaw.** Criterion 3: if the browser can't play the clip, a link to the file shows instead. The link was inside `<audio>`, where only a browser with no audio player at all shows it. A browser that has a player but can't play M4A shows a dead player and nothing else. The agent knew, and said so in its report: it read "no other words" as ruling the link out. Two rules met, and it picked one.
10. **The fix, in its own commit.** The link moves outside the player, into its own paragraph.
11. **And a check that would have caught it.** In the Console, point the player at a file it can't play, wait for the error, then look for a visible link to the clip. FAIL before the fix, PASS after.

</details>

## Links

- The project: the [live site](https://matthewgibbons-work.github.io/dight250-minimal-expression/), the [repo](https://github.com/matthewgibbons-work/dight250-minimal-expression), and its [`PROMPT.md`](https://github.com/matthewgibbons-work/dight250-minimal-expression/blob/main/PROMPT.md)
- MDN: [`<audio>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/audio), including what its fallback content is for
- [Understanding WCAG 1.2.1: Audio-only and Video-only](https://www.w3.org/WAI/WCAG22/Understanding/audio-only-and-video-only-prerecorded.html): why an audio clip needs a transcript
- MDN: [`repeat()` with `auto-fit`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/repeat) and [container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries)
- [W3C HTML validator](https://validator.w3.org/nu/) and the [axe DevTools browser extension](https://www.deque.com/axe/devtools/), free
