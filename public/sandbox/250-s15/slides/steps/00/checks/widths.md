<!-- slide:file -->
# Passes, but is it what we meant?

We resized the page from 300px to 1920px and noted where the layout changes (page width, not counting the scrollbar):

| Window | Columns | Swatches beside the words? |
| --- | --- | --- |
| 300–629px | 1 | no |
| 630–695px | 1 | **yes** |
| 696–1039px | 2 | no |
| 1040px and up | 3 | no |

Criterion 8 adds a second column at 696px, and that halves each card. Criterion 9's container query needs a card 34rem wide inside. Each passes on its own. Together, the side-by-side layout shows in a band 66 pixels wide that almost nobody uses. The agent checked it at 640px and called it done. The prompt never said at what widths.
<!-- /slide:file -->
