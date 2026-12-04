<!-- slide:file -->
# The tests

```text
$ npx vitest run
 ✓ src/lib/filter.test.js (8 tests)
   ✓ an empty query and type match everything
   ✓ matches any part of a name, ignoring case and outer spaces
   ✓ finds a Pokémon by number, with or without # and leading zeros
   ✓ filters by type
   ✓ combines the query and the type
   ✓ returns an empty list when nothing matches
   ✓ returns each type once, in alphabetical order
   ✓ returns an empty list for an empty list

 Tests  8 passed (8)
```

Green says these eight cases work. It says nothing about the cases nobody wrote. Which search would a real fan type that isn't here?
<!-- /slide:file -->
