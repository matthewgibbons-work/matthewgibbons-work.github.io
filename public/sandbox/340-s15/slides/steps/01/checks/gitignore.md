<!-- slide:file -->
# One more, and it's the prompt's fault

```text
$ git status
?? .astro/
?? dist/
?? node_modules/
```

No `.gitignore`. The prompt said "Create exactly these" twelve files, and the agent did, and said so. `git add .` would have committed 235 packages.

Fixed in its own commit. The prompt is code too: next time, the Files layer says ".gitignore for node_modules, dist and .astro".
<!-- /slide:file -->
