<!-- slide:file -->
# 4. Ask the agent to explain

**We asked:** explain `grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));` for a first-year student. What would break with just `minmax(20rem, 1fr)`?

**It said (shortened):** read it inside out. `min(100%, 20rem)` picks the smaller width, so a card is never wider than the grid. `minmax(…, 1fr)` lets each column grow to an equal share. `auto-fit` makes as many columns as fit. Without `min()`, on a 320px phone the grid is 288px wide, so a 320px card sticks out 32px and the page scrolls sideways. "The same happens at 200% zoom on a laptop."

**Check the explanation too.** 200% of a 1280px window is 640px wide, and 20rem fits. It's 400% zoom that gives 320px. Everything else holds up.
<!-- /slide:file -->
