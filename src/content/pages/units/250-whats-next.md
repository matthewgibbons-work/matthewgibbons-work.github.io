---
title: "What's next"
description: "The last lecture, as a page to read: what JavaScript is, three things to try on your own site tonight in the Console, what DIGHT 340 does with it, where to learn next for free, and how to keep your site alive."
courses: [dight250]
ready: true # flipped Dec 4 at Matthew's request
session: 14
date: 2026-12-09
live: 2026-12-07 # published early Dec 7 at Matthew's request, to walk students through it in class
---

# What's next

**Class doesn't meet today. This page is the last lecture.** Read it when you have time; nothing here is graded. Your Final Project is due Sat Dec 12 at 11:59 pm, and the open lab that day is for final help.

You can write a page in semantic HTML, style it with hand-written CSS that works from a phone to a projector, check it with the validator and axe, publish it on GitHub Pages, and tell an agent exactly what to build and how you'll check it. Here's the one layer you haven't touched, and where to go from here.

## What JavaScript is

A web page has three layers, and each has one job:

- **HTML is structure:** what each thing *is*. A heading, a list, a form, a link.
- **CSS is presentation:** how it *looks*. Color, type, layout, how it changes with the screen.
- **JavaScript is behavior:** what it *does* when something happens. A click, a key press, a form being sent, data arriving.

CSS can already react to a few things: `:hover`, `:focus`, the screen's width, a user's reduced-motion setting. JavaScript can react to anything, and change anything. It can add or remove elements, remember what someone chose, check a form before it's sent, or fetch fresh data from another site without reloading the page.

It lives in a `<script>` element, usually pointing at a file: `<script src="script.js" defer></script>` in the `<head>`. `defer` tells the browser to run it after the HTML has loaded, so the elements it looks for exist by then. MDN's [What is JavaScript?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript) is the best short introduction: a few pages, with examples you can run.

One rule carries over from everything you've done: **use HTML first.** A `<details>` element opens and closes with no script. A `<button>` already works with the keyboard; a `<div>` with a click handler doesn't. JavaScript is for what HTML and CSS can't do.

## Try it tonight

You can run JavaScript on any page you have open, including your own live site, in the browser's **Console**. Open your site, then DevTools (right-click → Inspect), and choose the Console tab. Paste each example and press Enter.

**Nothing you do here is saved.** It changes the page in your browser only, and it's gone when you reload. Your final stays HTML and CSS.

**1. Change the heading.**

```js
document.querySelector('h1').textContent = 'Edited from the Console';
```

`document` is the page. `querySelector('h1')` finds the first element that matches a CSS selector, the same selectors you've written all term. `textContent` is the text inside it. Try another selector, such as `'nav a'` or `'.card h2'`.

**2. Ask the page a question.**

```js
document.querySelectorAll('a').length
```

`querySelectorAll` finds every match, and `.length` counts them. The Console prints the answer: how many links your page has. JavaScript reads the page as well as changing it.

**3. Add a button that does something.**

```js
document.head.insertAdjacentHTML('beforeend', '<style>.flipped { filter: invert(1); }</style>');
const button = document.createElement('button');
button.textContent = 'Flip the colors';
document.body.prepend(button);
button.addEventListener('click', () => {
  document.documentElement.classList.toggle('flipped');
});
```

The first line adds one CSS rule. The next three make a real `<button>` and put it on the page. The last part says: *when this button is clicked, add the class `flipped` to the page, or take it off if it's there.* Click it, then Tab to it and press Enter: it works from the keyboard too, because it's a `<button>`. That's the whole pattern of an interactive page: find an element, listen for an event, change a class, and let CSS do the looking.

Chrome's [Run JavaScript in the Console](https://developer.chrome.com/docs/devtools/console/javascript) has more to try. MDN has a page for each piece: [`querySelector()`](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector), [`addEventListener()`](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener), and [`classList`](https://developer.mozilla.org/en-US/docs/Web/API/Element/classList).

## What DIGHT 340 does with this

[DIGHT 340](/340/) starts where this course stops, and you'll keep using everything from here.

- **JavaScript and the DOM:** the language itself, then the page as objects you can find, change, and listen to, as in the examples above, with the keyboard and screen readers in mind from the start.
- **Live data:** fetching data from another site (it uses PokéAPI, a free Pokémon database), waiting for it, and handling what happens when it doesn't arrive.
- **Tools and tests:** npm packages, a build tool, and small automated tests that check your code does what you said.
- **Svelte:** a way to build an interface from components, each one a small file of HTML, CSS, and JavaScript, which updates the page for you when its data changes.
- **Astro:** a way to build a whole site from layouts and pages, with most of it made ahead of time as plain HTML, and Svelte only where a page needs to react.

It ends the way this course did: you specify, the agent writes, and you verify and explain.

## Where to go next

All free. Pick one and finish it, rather than starting three.

- **[MDN: Learn web development](https://developer.mozilla.org/en-US/docs/Learn_web_development):** the course closest to this one, from the people who write the reference you've used all term. Its [JavaScript module](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting) is the natural next step after this page.
- **web.dev Learn [HTML](https://web.dev/learn/html), [CSS](https://web.dev/learn/css), and [Accessibility](https://web.dev/learn/accessibility):** short, current courses from the Chrome team. Good for going deeper on what you already know: the CSS course covers Grid, Flexbox, and logical properties further than we had time for.
- **[javascript.info](https://javascript.info/):** the modern JavaScript tutorial, from the basics to how the browser works. Clear, thorough, and each chapter ends with tasks.
- **[freeCodeCamp's JavaScript Certification](https://www.freecodecamp.org/learn/javascript-v9/):** learn by doing, in small steps in the browser, with projects to build. Sign in (free) to save your progress.
- **[The Odin Project](https://www.theodinproject.com/):** a whole path, from the basics to full-stack, built around real projects on your own computer with Git. For when you want structure and a long runway.

## Keep your site alive

Your site stays up after the course ends. GitHub Pages keeps serving it as long as the repo exists, so your hub, your Sparks, your Prototypes, and your Final Project are a portfolio you can link to.

- **Keep editing it** the way you have all term: change a file, commit, push, and it's live in a minute or two. Your agent works the same outside the course; its rules are in your repo's `AGENTS.md`, and you can change them.
- **Add a new project** as a folder in your hub, and link it from your home page.
- **The docs:** [GitHub Pages](https://docs.github.com/en/pages) covers custom domains and [a custom 404 page](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site), if you want one.
