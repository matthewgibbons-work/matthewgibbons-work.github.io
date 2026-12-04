// slide:file
// Pure functions for searching the Pokémon list by name or number, and filtering it by type.

// Does one Pokémon match the search text? The text is already trimmed and lower case.
function matchesQuery(pokemon, query) {
  if (query === '') {
    return true;
  }
  // "25" and "#025" are both searches for number 25.
  const digits = query.startsWith('#') ? query.slice(1) : query;
  if (/^\d+$/.test(digits)) {
    return pokemon.id === Number(digits);
  }
  return pokemon.name.toLowerCase().includes(query);
}

// Does one Pokémon have the chosen type? An empty type means "All types".
function matchesType(pokemon, type) {
  return type === '' || pokemon.types.includes(type);
}

// Returns the Pokémon that match both the search text and the type.
export function filterPokemon(pokemon, { query = '', type = '' } = {}) {
  const cleanQuery = query.trim().toLowerCase();
  return pokemon.filter((one) => matchesQuery(one, cleanQuery) && matchesType(one, type));
}

// Returns every type used in the list, each once, in alphabetical order.
export function typesIn(pokemon) {
  const types = new Set();
  for (const one of pokemon) {
    for (const type of one.types) {
      types.add(type);
    }
  }
  return [...types].sort();
}
// /slide:file
