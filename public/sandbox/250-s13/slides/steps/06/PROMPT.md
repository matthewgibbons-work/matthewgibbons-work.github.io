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

## Acceptance criteria

1. Both pages pass the W3C HTML validator (https://validator.w3.org/nu/) with no errors or warnings.
2. Both pages share one layout: a skip link to main, a header with the site name and a nav linking the two pages, main, and a footer. The nav marks the current page with aria-current="page". Each page has its own <title> and exactly one <h1>.
3. The home page plays media/superman-1941.m4a in an <audio> element with controls, which doesn't play until the visitor presses play. If the browser can't play it, a link to the file shows instead.
4. The full transcript is on the home page as HTML text, right after the audio, under a heading "Transcript", copied word for word from media/superman-1941-transcript.txt. It's visible without clicking anything.
5. The heading "Superman" is set in Bungee, with a fallback font named after it.
6. items.html shows the three shows as a list of cards. Each card sets its four colors and its font as custom properties (--bg, --text, --accent-1, --accent-2, and --font) on that card's class, and every color and font inside the card comes from those properties.
7. Each card's heading and words use its --text color on its --bg color and its own font. Each card also lists all four colors as swatches, each with its name and hex value as text beside it, so no color is shown by color alone.
8. The cards are laid out with CSS Grid using repeat(auto-fit, minmax(...)), so they go from one column to several as the window widens, without a media query.
9. Each card is a container (container-type: inline-size), and a container query moves its swatches beside its words when the card is wide enough, and stacks them when it's narrow.
10. style.css has exactly one @media rule, on the home page: on a wide screen the clip and its words sit side by side.
11. The h1 and the card headings size with clamp(), so they grow with the window between a set minimum and maximum.
12. Both pages work with the keyboard alone, with a visible focus outline on every link and the audio controls. They're readable at 320px wide and at 200% zoom with no sideways scrolling. Text contrast is at least 4.5:1 everywhere, the cards included.
13. An axe DevTools scan of each page reports no violations.

## Don'ts

- Don't write content beyond the words above: no extra shows, history, trivia, quotes, or about page.
- Don't add pages, features, or files beyond the lists above: no dark mode, animations, galleries, or a third show.
- Don't use JavaScript, a CSS framework, a reset library, icon sets, or images. Write the CSS yourself.
- Don't change, move, or re-encode the files in media/.
- Don't commit or push. When you're done, list each acceptance criterion and say how you checked it, or that you couldn't.
<!-- /slide:prompt -->
