// Code slides (session 10 experiment 1, Nov 18): turns each Live demo sandbox's
// slides/deck.yml into slides/slides.json, which CodeSlides.astro plays in the unit page.
//
// A deck lists steps. Each step names a folder under slides/steps/ (the whole page or app as it
// stands after that demo step), a file in it, and a region: the lines between a
// `slide:<region>` marker line and a `/slide:<region>` marker line (any comment syntax). Only
// that region is shown on the slide; marker lines are dropped. Shiki highlights it here, at
// sync time, with a theme whose colours are CSS variables (set in global.css from the site's
// own contrast-checked palette), so the browser never loads Shiki, only the magic-move renderer.
//
// Previews: a 250 step folder is its own page (steps/NN/<file>). A 340 step is built once in
// prep by dight-refactor/tools/slides (`npm run previews -- 340-sNN`) into slides/preview/NN/.
// `preview: false` on a step (a compile error shown on purpose) means no preview. `show: <selector>`
// scrolls the preview to the part the step changes.
//
// New code: each step's added or changed lines (against the last step showing the same file and
// region) get a tint, and the code panel scrolls to them. `focus: <text>` scrolls to the first
// line containing that text instead, for a step whose point isn't the line that changed. `page:` previews another page in the step
// (250: a file in the folder; 340: a path under the built preview, such as berries/index.html).
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createHighlighter, createCssVariablesTheme } from 'shiki';
import { codeToKeyedTokens } from '@shikijs/magic-move/core';
import { parse } from 'yaml';

const theme = createCssVariablesTheme({ name: 'site', variablePrefix: '--code-', fontStyle: true });
let highlighter;

function region(text, name, where) {
  const lines = text.split('\n');
  const start = lines.findIndex((l) => new RegExp(`(^|[^/])slide:${name}\\b`).test(l));
  const end = lines.findIndex((l, i) => i > start && l.includes(`/slide:${name}`));
  if (start < 0 || end < 0) throw new Error(`${where}: no slide:${name} … /slide:${name} markers`);
  const body = lines.slice(start + 1, end).filter((l) => !/\/?slide:[\w-]+/.test(l));
  const indent = Math.min(...body.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
  return body.map((l) => l.slice(indent)).join('\n');
}

// Lines of `after` that are new or changed since `before` (longest common subsequence).
function changedLines(before, after) {
  const b = after.split('\n');
  if (before === undefined) return new Set();
  const a = before.split('\n');
  const len = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      len[i][j] = a[i] === b[j] ? len[i + 1][j + 1] + 1 : Math.max(len[i + 1][j], len[i][j + 1]);
  const changed = new Set();
  let i = 0;
  let j = 0;
  while (j < b.length) {
    if (i < a.length && a[i] === b[j]) i++, j++;
    else if (i < a.length && len[i + 1][j] >= len[i][j + 1]) i++;
    else changed.add(j++);
  }
  return changed;
}

// Highlight the new lines' tokens (not their indent) and work out where the code panel scrolls:
// the line holding `focus` text if the step has one, else the new lines. Returns the scroll
// target as [first, last] token indexes, or null to leave the panel at the top.
// The highlight is an inline style on every token, not a class: magic-move replaces a moved
// token's class list, which would cancel its move animation.
function mark(tokens, code, changed, focus, where) {
  let focusLine = null;
  if (focus) {
    focusLine = code.split('\n').findIndex((l) => l.includes(focus));
    if (focusLine < 0) throw new Error(`${where}: focus "${focus}" isn't in the region`);
  }
  const targetLines = focusLine !== null ? new Set([focusLine]) : changed;
  let line = 0;
  let lineStart = true;
  let first = null;
  let last = null;
  tokens.tokens.forEach((token, n) => {
    if (token.content === '\n') {
      line++;
      lineStart = true;
      return;
    }
    const indent = lineStart && !token.content.trim();
    lineStart &&= indent;
    const isNew = changed.has(line) && !indent;
    token.htmlStyle = { 'background-color': isNew ? 'var(--code-new)' : 'transparent' };
    if (targetLines.has(line) && !indent) {
      first ??= n;
      last = n;
    }
  });
  return first === null ? null : [first, last];
}

export async function buildDecks(sandboxRoot) {
  let entries;
  try {
    entries = await readdir(sandboxRoot, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries.filter((e) => e.isDirectory())) {
    const slides = path.join(sandboxRoot, entry.name, 'slides');
    let deck;
    try {
      deck = parse(await readFile(path.join(slides, 'deck.yml'), 'utf8'));
    } catch {
      continue;
    }
    highlighter ??= await createHighlighter({ themes: [theme], langs: ['html', 'css', 'javascript', 'svelte', 'astro', 'markdown'] });
    const course = entry.name.split('-')[0];
    const previous = new Map();
    const steps = [];
    for (const s of deck.steps) {
      const step = String(s.step).padStart(2, '0');
      const where = `sandbox/${entry.name}/slides/steps/${step}/${s.file}`;
      const code = region(await readFile(path.join(slides, 'steps', step, s.file), 'utf8'), s.region, where);
      const preview =
        s.preview === false
          ? null
          : course === '250'
            ? `steps/${step}/${s.page ?? s.file}`
            : `preview/${step}/${s.page ?? 'index.html'}`;
      const key = `${s.file}#${s.region}`;
      const tokens = codeToKeyedTokens(highlighter, code, { lang: s.lang, theme: 'site' }, false);
      const target = mark(tokens, code, changedLines(previous.get(key), code), s.focus, where);
      steps.push({
        title: s.title,
        look: s.look,
        file: s.file,
        region: s.region,
        preview,
        show: s.show ?? null,
        target,
        tokens,
      });
      previous.set(key, code);
    }
    await writeFile(path.join(slides, 'slides.json'), JSON.stringify({ title: deck.title, steps }));
    console.log(`  slides: ${entry.name} (${steps.length} steps)`);
  }
}
