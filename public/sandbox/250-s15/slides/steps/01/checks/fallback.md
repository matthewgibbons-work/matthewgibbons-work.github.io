<!-- slide:file -->
# The check that would have caught it

Paste into the Console on the home page:

```js
const a = document.querySelector('audio');
a.preload = 'auto';
a.src = 'media/superman-1941-transcript.txt'; // a file it can't play
a.load();
a.addEventListener('error', () => {
  const links = [...document.querySelectorAll('a[href="media/superman-1941.m4a"]')]
    .filter((l) => l.getClientRects().length > 0);
  console.log(a.error.code, links.length ? 'PASS' : 'FAIL');
});
```

Before the fix: `4 FAIL` (no visible link). After: `4 PASS`. Nothing is saved; reload and it's gone.
<!-- /slide:file -->
