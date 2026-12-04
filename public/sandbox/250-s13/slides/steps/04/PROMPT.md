<!-- slide:prompt -->
Build a two-page website called Minimal Expression in this folder, from scratch. The folder already holds media/superman-1941.m4a (a 17-second audio clip) and media/superman-1941-transcript.txt (its transcript). Read this whole prompt before you start.

## Goal

The site defines Saturday-morning pop culture with as little as possible. The home page uses one sound clip and one font. The second page shows three shows, each defined by four colors and one font. A visitor should come away seeing how much a clip, a palette, or a typeface says about a show on its own. It's also a teaching example for students in their first web course, so a student should be able to read every line. Prefer plain, readable code over clever code.

## Constraints

- HTML and CSS only: no JavaScript, no build step, no package.json. The files open straight from the folder in a browser.
- The site deploys to GitHub Pages from the main branch at https://matthewgibbons-work.github.io/dight250-minimal-expression/, so every link and file path is relative.
- One stylesheet, style.css, shared by both pages. Mobile first: the base styles are for a narrow screen.
- Fonts come from Google Fonts, and only these four: Bungee, Creepster, Audiowide, and Chewy. Body text uses the system font stack.
- Accessibility floor: WCAG 2.2 AA.

## Files

Create exactly these, and leave the two files in media/ as they are:

- index.html: the home page, with the clip
- items.html: the second page, "Four colors"
- style.css: all the styles, with a short comment above each section
- README.md: what the site is, and how to view it locally and on GitHub Pages
- .gitignore: ignores .DS_Store

## The content

Use these words as written. Don't add others beyond headings, labels, and the link text.

- Site name, in the header of both pages: Minimal Expression
- Home page heading: Minimal Expression
- Home page intro: Saturday-morning pop culture, defined with as little as possible: one clip and one font here, four colors and one font on the next page.
- The clip's heading, set in Bungee: Superman
- The clip's credit: The opening narration of Superman (Fleischer Studios, 1941), in the public domain.
- About the clip: The first Fleischer Superman cartoon opens on a planet about to end, before Superman has even arrived. The narrator's voice already tells you what kind of hero he is.
- About the font: Bungee, a signage face built for headlines on buildings. Tall, square, and heavy, like the title cards and the Daily Planet's rooftop globe.
- Four colors page heading: Four colors and a font
- Four colors intro: Three Saturday-morning shows, each defined by four colors and one font. The text on each card uses two of its colors; the other two are shown as swatches.
- Footer on both pages: Built for DIGHT 250 on Dec 7, 2026, by an AI agent from one prompt.

The three shows, in this order. Each color has a role (background, text, accent 1, accent 2), a name, and a hex value.

1. Scooby-Doo, Where Are You!
   - Background: Night purple #2a1145
   - Text: Slime green #b8e04a
   - Accent 1: Van orange #f28c28
   - Accent 2: Van teal #3fa7a0
   - Font: Creepster
   - Words: A night-time purple and a lime green you'd only find in a haunted house, with the Mystery Machine's orange and teal riding along. Creepster drips like every fake ghost's sheet.
2. The Jetsons
   - Background: Kitchen cream #fff4e0
   - Text: Space navy #14213d
   - Accent 1: Rocket orange #ff7f11
   - Accent 2: Orbit turquoise #2ec4c4
   - Font: Audiowide
   - Words: Cream and navy like a 1962 kitchen catalogue, with the orange and turquoise of a sky full of flying cars. Audiowide is the future as the sixties drew it: round, wide, and chrome.
3. Schoolhouse Rock!
   - Background: Bus yellow #ffd23f
   - Text: Chalkboard #2b2d42
   - Accent 1: Poster red #ee4266
   - Accent 2: Poster blue #1b6ca8
   - Font: Chewy
   - Words: School-bus yellow and chalkboard grey, with the red and blue of a seventies poster. Chewy bounces like the songs: three minutes, one lesson, stuck in your head for life.

<!-- /slide:prompt -->
