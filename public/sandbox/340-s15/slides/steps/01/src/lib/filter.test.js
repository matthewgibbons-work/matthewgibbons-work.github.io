// slide:file
// Tests for the search and type filter in filter.js.
import { describe, expect, test } from 'vitest';
import { filterPokemon, typesIn } from './filter.js';

// A few made-up list entries, shaped like the ones the home page passes to the filter.
const pokemon = [
  { id: 1, name: 'Bulbasaur', types: ['Grass', 'Poison'] },
  { id: 4, name: 'Charmander', types: ['Fire'] },
  { id: 25, name: 'Pikachu', types: ['Electric'] },
  { id: 83, name: 'Farfetch’d', types: ['Normal', 'Flying'] },
  { id: 122, name: 'Mr. Mime', types: ['Psychic', 'Fairy'] },
];

function names(list) {
  return list.map((one) => one.name);
}

describe('filterPokemon', () => {
  test('an empty query and type match everything', () => {
    expect(filterPokemon(pokemon, { query: '', type: '' })).toEqual(pokemon);
  });

  test('matches any part of a name, ignoring case and outer spaces', () => {
    expect(names(filterPokemon(pokemon, { query: '  CHU ', type: '' }))).toEqual(['Pikachu']);
    expect(names(filterPokemon(pokemon, { query: 'mr. m', type: '' }))).toEqual(['Mr. Mime']);
  });

  test('a straight apostrophe finds a name with a curly one', () => {
    expect(names(filterPokemon(pokemon, { query: "farfetch'd", type: '' }))).toEqual(['Farfetch’d']);
    expect(names(filterPokemon(pokemon, { query: 'farfetch’d', type: '' }))).toEqual(['Farfetch’d']);
  });

  test('finds a Pokémon by number, with or without # and leading zeros', () => {
    expect(names(filterPokemon(pokemon, { query: '25', type: '' }))).toEqual(['Pikachu']);
    expect(names(filterPokemon(pokemon, { query: '#025', type: '' }))).toEqual(['Pikachu']);
  });

  test('filters by type', () => {
    expect(names(filterPokemon(pokemon, { query: '', type: 'Fire' }))).toEqual(['Charmander']);
  });

  test('combines the query and the type', () => {
    expect(names(filterPokemon(pokemon, { query: 'a', type: 'Grass' }))).toEqual(['Bulbasaur']);
  });

  test('returns an empty list when nothing matches', () => {
    expect(filterPokemon(pokemon, { query: 'zzz', type: '' })).toEqual([]);
    expect(filterPokemon(pokemon, { query: 'pikachu', type: 'Fire' })).toEqual([]);
  });
});

describe('typesIn', () => {
  test('returns each type once, in alphabetical order', () => {
    const withRepeat = [...pokemon, { id: 2, name: 'Ivysaur', types: ['Grass', 'Poison'] }];
    expect(typesIn(withRepeat)).toEqual(['Electric', 'Fairy', 'Fire', 'Flying', 'Grass', 'Normal', 'Poison', 'Psychic']);
  });

  test('returns an empty list for an empty list', () => {
    expect(typesIn([])).toEqual([]);
  });
});
// /slide:file
