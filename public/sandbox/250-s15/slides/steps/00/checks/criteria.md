<!-- slide:file -->
# 2. Every criterion, one at a time

| # | Criterion | How we checked | |
| --- | --- | --- | --- |
| 1 | W3C validator, no messages | sent both pages: 0 and 0 | ✓ |
| 2 | layout, skip link, `aria-current`, one `h1` | read both pages; tabbed | ✓ |
| 3 | `<audio>`, no autoplay, a link if it can't play | read it; broke the player on purpose | ✗ |
| 4 | the transcript, word for word | compared it with the `.txt`: equal | ✓ |
| 5 | "Superman" in Bungee, with a fallback | computed style; font loaded | ✓ |
| 6 | five custom properties per card | read the CSS; computed styles | ✓ |
| 7 | text on background, swatches named | read it | ✓ |
| 8 | `auto-fit` + `minmax()`, no media query | resized: 1, 2, 3 columns | ✓ |
| 9 | container query moves the swatches | resized: it does… at 630–695px | ✓ … |
| 10 | exactly one `@media` | counted: 1 | ✓ |
| 11 | `clamp()` on the headings | read the CSS | ✓ |
| 12 | keyboard, 320px, 200%, contrast | pressed Tab; 320 and 640px wide | ✓ |
| 13 | axe DevTools: no violations | axe-core in the page: 0. The extension: now, live | … |

The agent said all thirteen pass, and then told us two of them weren't quite right. Read the report.
<!-- /slide:file -->
