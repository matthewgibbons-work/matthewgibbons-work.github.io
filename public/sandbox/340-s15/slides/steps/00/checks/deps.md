<!-- slide:file -->
# Dependencies

```text
$ npm ls --depth=0
+-- @astrojs/svelte@9.1.6
+-- astro@7.4.13
+-- svelte@5.57.3
`-- vitest@4.1.12
```

- Four, exactly the four the prompt pinned, at its versions. No extras.
- Each one is real: it's on npm, from the project you'd expect. Agents can name packages that don't exist, or a lookalike.
- 235 packages in `node_modules` come with those four. `package-lock.json` pins every one, so the Actions build installs the same.
<!-- /slide:file -->
