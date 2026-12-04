<!-- slide:file -->
# Ask the agent to explain

**The line we'd least be able to explain:** `cache.set(url, download(url))` in `pokeapi.js`. Why store the promise, not the JSON?

**We asked, in the same session:** "Why does `fetchJson` put the promise from `download(url)` into the cache, rather than awaiting it and caching the JSON? What would go wrong if it cached the JSON instead?"

**Its answer, in short:** the build starts all 151 at once, and dozens of them need the same type and stat URLs at the same moment. Caching the promise means the first request starts the download and the rest wait on it. Caching the JSON would store nothing until the first answer came back, so every request before then would fetch again. "The data would still come out correct."

**Then check the explanation:** we counted fetches during a build. 326 URLs, 326 fetches, none repeated.
<!-- /slide:file -->
