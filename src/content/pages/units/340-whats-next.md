---
title: "What's next"
description: "The last lecture, as a page to read: DevTools beyond the basics, the landscape around Svelte and Astro grouped by the question each tool answers, and where to go next."
courses: [dight340]
ready: true # flipped Dec 4 at Matthew's request
session: 14
date: 2026-12-09
live: 2026-12-07 # published early Dec 7 at Matthew's request, to walk students through it in class
---

# What's next

**Class doesn't meet today. This page is the last lecture.** Read it when you have time; nothing here is graded. The Final Project is due Wed Dec 16 at 11:59 pm, and the open lab that day is for final help.

You can build and ship a site with Svelte islands in Astro, test its logic, check it with axe, and write a prompt an agent can build from. Here's what to learn next, and where to learn it for free.

## DevTools beyond the basics

You've used the Elements panel, the Console, and Network's list of requests. These are the parts worth learning next, and when you'd reach for each one.

- **[The Sources panel and breakpoints](https://developer.chrome.com/docs/devtools/javascript):** when you'd add a `console.log` to see what a variable holds. Pause the code there instead and read every variable at once, then step through line by line. [Breakpoint types](https://developer.chrome.com/docs/devtools/javascript/breakpoints) covers pausing on a click, a fetch, or an exception.
- **[The `debugger;` statement](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger):** one line in your code that pauses there when DevTools is open. Handy inside a Svelte component, where finding the line in Sources is harder.
- **[Network throttling and request blocking](https://developer.chrome.com/docs/devtools/network/reference):** when you want to see your loading state. Throttle to slow 4G, or block the API's URL, and watch what your island does when the data is slow or never comes.
- **[Performance](https://developer.chrome.com/docs/devtools/performance) and [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview):** when a page feels slow and you want to know why. Lighthouse gives a report with fixes; Performance records exactly what the browser did, frame by frame.
- **[Application](https://developer.chrome.com/docs/devtools/application):** when your site keeps something in the browser (`localStorage`, cookies, a cache). See it, change it, and clear it.
- **[The Accessibility tree](https://developer.chrome.com/docs/devtools/accessibility/reference):** when you want to know what a screen reader gets: each element's role and accessible name, without turning VoiceOver on.
- **Svelte DevTools:** the [browser extension](https://github.com/sveltejs/svelte-devtools) shows components, props, and state, but supports Svelte 4 only. For Svelte 5, its README points to [vite-devtools-svelte](https://sveltejs.github.io/vite-devtools-svelte/), which runs on your dev server and says it's in early development.

The [Chrome DevTools docs](https://developer.chrome.com/docs/devtools) cover every panel, with short walkthroughs.

## The landscape, by the question each tool answers

Every tool below answers a question you've already answered once this term. Start from how you answered it, and the rest is a different answer to the same question.

### How do I build the interactive parts? (UI frameworks)

You used **Svelte**: components, reactive state (runes), and props. These answer the same question:

- [React](https://react.dev/learn): the most used. Components are functions, state is `useState`, and a component re-renders when its state changes. Its docs teach by building.
- [Vue](https://vuejs.org/guide/introduction.html): the closest to Svelte, with single-file components and reactive state. Easy to read after this course.
- [Solid](https://docs.solidjs.com/): JSX like React, but fine-grained updates like Svelte's runes, with no re-rendering.
- [Angular](https://angular.dev/tutorials): a full framework with more built in, common in large companies. Its tutorials run in the browser.

### How do I make a whole site from components? (meta-frameworks)

You used **Astro**: pages, routing from files, data at build time, and islands. These answer the same question, usually with more running on a server:

- [SvelteKit](https://svelte.dev/docs/kit/introduction): Svelte's own. Routing from files like Astro's, but the whole app is Svelte, with `load` functions and server code.
- [Next.js](https://nextjs.org/learn): the same idea for React. Its free course builds a full app.
- [Nuxt](https://nuxt.com/docs/getting-started/introduction): the same idea for Vue.

### Where does the data live, and who owns it? (state and data)

You kept state in a component and passed it down as props, and fetched at build time or in an island. Next:

- [Svelte's `$state` in `.svelte.js` modules](https://svelte.dev/docs/svelte/$state): state shared between components, without a library.
- [TanStack Query](https://tanstack.com/query/latest): caching and refetching data from an API, so you don't write the loading and error logic each time. It works with Svelte, React, Vue, and Solid.

### How do I know it works? (testing)

You used **Vitest** on pure modules like `filter.js`. Playwright was planned for this course and cut, and it's the next one to learn:

- [Vitest](https://vitest.dev/guide/): keep going. Mocking, coverage, and testing components.
- [Testing Library for Svelte](https://testing-library.com/docs/svelte-testing-library/intro): test a component the way a person uses it, by its label and role, not its code.
- [Playwright](https://playwright.dev/docs/intro): drives a real browser through your site, clicks and types, and can run axe on each page.

### How do I style it? (styling)

You wrote your own CSS, scoped to each component. Next:

- [Astro's styling guide](https://docs.astro.build/en/guides/styling/): scoped styles, global styles, and how Astro loads CSS from other tools.
- [Tailwind CSS](https://tailwindcss.com/docs): utility classes in the markup instead of a stylesheet. Widely used, and agents often reach for it.

### How does my code get to the browser? (build tools)

- [Vite](https://vite.dev/guide/): what runs under Astro, SvelteKit, and Vitest. You've used it all term without seeing it. Its guide explains the dev server and the build.

## Where to go next

### TypeScript

The next step for most of you. It adds types to JavaScript, so your editor catches a wrong prop or a missing field before the browser does. Svelte and Astro both support it, and most code you'll read uses it.

- [The TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html): the official guide, start to finish.
- [TypeScript in Svelte](https://svelte.dev/docs/svelte/typescript) and [in Astro](https://docs.astro.build/en/guides/typescript/): `<script lang="ts">`, typed props, and typed content collections.

### Deeper JavaScript

- [javascript.info](https://javascript.info/): the language, in order, with tasks. Go back to closures, promises, and `async`/`await`.
- [MDN's JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide): the reference you've been using, read as a course.

### Backends and databases

Everything this term was static: built once, served as files. The next step is code that runs when someone asks.

- [Astro on-demand rendering](https://docs.astro.build/en/guides/on-demand-rendering/) and [endpoints](https://docs.astro.build/en/guides/endpoints/): pages and APIs that run on a server, in the framework you know.
- [SvelteKit form actions](https://svelte.dev/docs/kit/form-actions): a form that saves to a server.
- [Node.js: Learn](https://nodejs.org/en/learn): JavaScript outside the browser.
- [SQLBolt](https://sqlbolt.com/): SQL, the language of most databases, in short exercises in the browser.

### A portfolio

Your Final Project is already a portfolio piece: live, tested, and accessible, with a record of how you built it. Keep it live on [GitHub Pages](https://docs.github.com/en/pages), and add to it. The [Svelte tutorial](https://svelte.dev/tutorial) is a good way to build the next one.

### Prompts you'd repeat

Rules you'd put in every prompt for a project can live in an [`AGENTS.md`](https://agents.md/) file at its root, which many coding agents read.
