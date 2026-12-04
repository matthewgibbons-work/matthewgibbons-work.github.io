// Fetches the original 151 Pokémon from PokéAPI at build time and shapes them for the pages.

const API = 'https://pokeapi.co/api/v2';

// slide:fetch
// One promise per URL, so each URL is fetched at most once per build,
// even when several pages ask for the same data at the same time.
const cache = new Map();

function fetchJson(url) {
  if (!cache.has(url)) {
    cache.set(url, download(url));
  }
  return cache.get(url);
}

async function download(url) {
  let response;
  try {
    response = await fetch(url);
  } catch (error) {
    throw new Error(`Could not reach PokéAPI at ${url}: ${error.message}`);
  }
  if (!response.ok) {
    throw new Error(`PokéAPI answered ${response.status} ${response.statusText} for ${url}`);
  }
  return response.json();
}
// /slide:fetch

// Species, types, and stats each have a list of names in many languages; pick the English one.
function englishName(resource) {
  return resource.names.find((entry) => entry.language.name === 'en').name;
}

// 25 becomes "#025".
function formatNumber(id) {
  return '#' + String(id).padStart(3, '0');
}

async function getPokemon(url) {
  const data = await fetchJson(url);
  const species = await fetchJson(data.species.url);

  const types = await Promise.all(
    data.types.map(async (entry) => englishName(await fetchJson(entry.type.url)))
  );

  const stats = await Promise.all(
    data.stats.map(async (entry) => ({
      key: entry.stat.name,
      label: englishName(await fetchJson(entry.stat.url)),
      value: entry.base_stat,
    }))
  );

  return {
    id: data.id,
    number: formatNumber(data.id),
    // The species name is written properly: "Mr. Mime", not "mr-mime".
    name: englishName(species),
    types,
    // PokéAPI gives height in decimetres and weight in hectograms.
    heightMetres: data.height / 10,
    weightKilograms: data.weight / 10,
    stats,
    artwork: data.sprites.other['official-artwork'].front_default,
  };
}

// Returns all 151 Pokémon, in Pokédex order.
export async function getAllPokemon() {
  const list = await fetchJson(`${API}/pokemon?limit=151`);
  return Promise.all(list.results.map((entry) => getPokemon(entry.url)));
}
