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
// scrolls the preview to the part the step changes. `page:` previews another page in the step
// (250: a file in the folder; 340: a path under the built preview, such as berries/index.html).
//
// New code: each step's added or changed lines (against the last step showing the same file and
// region) get a tint and a bar in the gutter, and the code panel scrolls to them. `focus: <text>`
// scrolls to the first line containing that text instead, for a step whose point isn't the line
// that changed. `fold: <label>` … `/fold` marker lines inside a region collapse those lines to
// one line on the slide (see fold() below).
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
  return body.map((l) => l.slice(indent));
}

// Folds: inside a region, `fold: <label>` … `/fold` marker lines (any comment syntax) hide the
// lines between them on the slide, which shows one line instead, in the marker's own comment
// syntax: `/* fold: color tokens */` becomes `/* … color tokens (25 lines) */`. The preview is
// the whole file, untouched. Returns the lines without fold markers (`raw`, what new-code marks
// compare), the lines the slide shows (`shown`), and where each raw line is shown (-1: folded).
const foldStart = /(^|[^/\w])fold:\s*/;
const foldEnd = /(^|[^\w])\/fold\b/;

function fold(lines, where) {
  const raw = [];
  const shown = [];
  const at = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (foldEnd.test(line)) throw new Error(`${where}: /fold with no fold: before it`);
    if (!foldStart.test(line)) {
      at.push(shown.length);
      raw.push(line);
      shown.push(line);
      continue;
    }
    const end = lines.findIndex((l, j) => j > i && foldEnd.test(l));
    if (end < 0) throw new Error(`${where}: fold: with no /fold after it`);
    const inside = lines.slice(i + 1, end);
    if (inside.some((l) => foldStart.test(l))) throw new Error(`${where}: folds can't nest`);
    const count = `${inside.length} line${inside.length === 1 ? '' : 's'}`;
    shown.push(line.replace(/fold:\s*(.*?)(\s*(?:\*\/|-->))?\s*$/, `… $1 (${count})$2`));
    for (const l of inside) {
      at.push(-1);
      raw.push(l);
    }
    i = end;
  }
  return { raw, shown, at };
}

// Lines of `after` that are new or changed since `before` (longest common subsequence).
function changedLines(a, b) {
  if (a === undefined) return new Set();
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

// Tint the new lines' tokens (not their indent) and list each new line as [first, last] token
// indexes, for the gutter bar. Also work out where the code panel scrolls: the `focus` line if
// the step has one, else the new lines, as [first, last] token indexes, or null for the top.
// The tint is an inline style on every token, not a class: magic-move replaces a moved token's
// class list, which would cancel its move animation.
function mark(tokens, changed, focusLine) {
  const targetLines = focusLine !== null ? new Set([focusLine]) : changed;
  const lineRanges = new Map();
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
    if (isNew) {
      const range = lineRanges.get(line);
      if (range) range[1] = n;
      else lineRanges.set(line, [n, n]);
    }
    if (targetLines.has(line) && !indent) {
      first ??= n;
      last = n;
    }
  });
  return { target: first === null ? null : [first, last], marks: [...lineRanges.values()] };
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
      const folded = fold(region(await readFile(path.join(slides, 'steps', step, s.file), 'utf8'), s.region, where), where);
      const code = folded.shown.join('\n');
      const preview =
        s.preview === false
          ? null
          : course === '250'
            ? `steps/${step}/${s.page ?? s.file}`
            : `preview/${step}/${s.page ?? 'index.html'}`;
      const key = `${s.file}#${s.region}`;
      const before = previous.get(key);
      // Compare the whole code, so a line that comes out of a fold isn't new unless it changed.
      const changed = new Set();
      for (const i of changedLines(before?.raw, folded.raw)) {
        if (folded.at[i] >= 0) changed.add(folded.at[i]);
        else console.warn(`  slides: ${where}: line ${i + 1} of the region changed inside a fold, so the slide won't show it`);
      }
      let focusLine = null;
      if (s.focus) {
        const i = folded.raw.findIndex((l) => l.includes(s.focus));
        if (i < 0) throw new Error(`${where}: focus "${s.focus}" isn't in the region`);
        if (folded.at[i] < 0) throw new Error(`${where}: focus "${s.focus}" is inside a fold`);
        focusLine = folded.at[i];
      }
      const tokens = codeToKeyedTokens(highlighter, code, { lang: s.lang, theme: 'site' }, false);
      const { target, marks } = mark(tokens, changed, focusLine);
      steps.push({
        title: s.title,
        look: s.look,
        file: s.file,
        region: s.region,
        preview,
        show: s.show ?? null,
        target,
        marks,
        tokens,
      });
      previous.set(key, folded);
    }
    await writeFile(path.join(slides, 'slides.json'), JSON.stringify({ title: deck.title, steps }));
    console.log(`  slides: ${entry.name} (${steps.length} steps)`);
  }
}
