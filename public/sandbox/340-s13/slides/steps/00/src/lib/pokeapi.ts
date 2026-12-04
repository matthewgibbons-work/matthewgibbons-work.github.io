// Build-time data layer for PokéAPI (https://pokeapi.co).
// Responses are cached on disk in .cache/ so repeat builds / dev reloads are fast.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const API = 'https://pokeapi.co/api/v2';
const CACHE_DIR = path.resolve('.cache/pokeapi');

/** How many Pokémon to include (151 = Generation I). Override with POKEDEX_LIMIT. */
export const POKEDEX_LIMIT = Number(process.env.POKEDEX_LIMIT ?? 151);

export const TYPE_COLORS: Record<string, string> = {
  normal: '#A8A77A', fire: '#EE8130', water: '#6390F0', electric: '#F7D02C',
  grass: '#7AC74C', ice: '#96D9D6', fighting: '#C22E28', poison: '#A33EA1',
  ground: '#E2BF65', flying: '#A98FF3', psychic: '#F95587', bug: '#A6B91A',
  rock: '#B6A136', ghost: '#735797', dragon: '#6F35FC', dark: '#705746',
  steel: '#B7B7CE', fairy: '#D685AD',
};

export interface Stat { name: string; value: number }
export interface EvolutionStep { id: number; name: string; trigger: string | null }

export interface Pokemon {
  id: number;
  name: string;
  displayName: string;
  types: string[];
  height: number; // metres
  weight: number; // kilograms
  baseExperience: number | null;
  abilities: { name: string; hidden: boolean }[];
  stats: Stat[];
  image: string;
  sprite: string | null;
  genus: string;
  flavorText: string;
  habitat: string | null;
  isLegendary: boolean;
  isMythical: boolean;
  evolutionChain: EvolutionStep[][]; // stages; each stage may branch
}

const STAT_LABELS: Record<string, string> = {
  hp: 'HP', attack: 'Attack', defense: 'Defense',
  'special-attack': 'Sp. Atk', 'special-defense': 'Sp. Def', speed: 'Speed',
};

export const titleCase = (s: string) =>
  s.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

const idFromUrl = (url: string) => Number(url.split('/').filter(Boolean).pop());

async function fetchJson<T = any>(url: string): Promise<T> {
  const key = createHash('sha1').update(url).digest('hex');
  const file = path.join(CACHE_DIR, `${key}.json`);
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch {}
  let lastErr: unknown;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
      const data = await res.json();
      await mkdir(CACHE_DIR, { recursive: true });
      await writeFile(file, JSON.stringify(data));
      return data as T;
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 500 * 2 ** attempt));
    }
  }
  throw lastErr;
}

/** Run `fn` over items with bounded concurrency, preserving order. */
async function mapLimit<T, R>(items: T[], limit: number, fn: (t: T) => Promise<R>): Promise<R[]> {
  const out = new Array<R>(items.length);
  let i = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (i < items.length) {
      const idx = i++;
      out[idx] = await fn(items[idx]);
    }
  });
  await Promise.all(workers);
  return out;
}

function flattenChain(node: any, trigger: string | null = null, depth = 0, stages: EvolutionStep[][] = []) {
  const id = idFromUrl(node.species.url);
  (stages[depth] ??= []).push({ id, name: node.species.name, trigger });
  for (const next of node.evolves_to) {
    const d = next.evolution_details?.[0];
    let t: string | null = null;
    if (d) {
      if (d.min_level) t = `Lv. ${d.min_level}`;
      else if (d.item) t = titleCase(d.item.name);
      else if (d.trigger?.name === 'trade') t = 'Trade';
      else if (d.min_happiness) t = 'Friendship';
      else if (d.trigger?.name) t = titleCase(d.trigger.name);
    }
    flattenChain(next, t, depth + 1, stages);
  }
  return stages;
}

async function loadPokemon(id: number): Promise<Pokemon> {
  const [p, species] = await Promise.all([
    fetchJson(`${API}/pokemon/${id}`),
    fetchJson(`${API}/pokemon-species/${id}`),
  ]);
  const chain = await fetchJson(species.evolution_chain.url);

  const en = (arr: any[]) => arr.find((e) => e.language.name === 'en');
  const flavor = species.flavor_text_entries.filter((e: any) => e.language.name === 'en');
  const flavorText = (flavor.at(-1)?.flavor_text ?? '').replace(/[\f\n\r­]+/g, ' ').replace(/\s+/g, ' ').trim();

  return {
    id,
    name: p.name,
    displayName: en(species.names)?.name ?? titleCase(p.name),
    types: p.types.map((t: any) => t.type.name),
    height: p.height / 10,
    weight: p.weight / 10,
    baseExperience: p.base_experience,
    abilities: p.abilities.map((a: any) => ({ name: titleCase(a.ability.name), hidden: a.is_hidden })),
    stats: p.stats.map((s: any) => ({ name: STAT_LABELS[s.stat.name] ?? s.stat.name, value: s.base_stat })),
    image:
      p.sprites.other?.['official-artwork']?.front_default ??
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
    sprite: p.sprites.front_default,
    genus: en(species.genera)?.genus ?? '',
    flavorText,
    habitat: species.habitat ? titleCase(species.habitat.name) : null,
    isLegendary: species.is_legendary,
    isMythical: species.is_mythical,
    evolutionChain: flattenChain(chain.chain),
  };
}

let cache: Promise<Pokemon[]> | undefined;

/** All Pokémon from #1 to POKEDEX_LIMIT, sorted by National Dex number. */
export function getAllPokemon(): Promise<Pokemon[]> {
  cache ??= mapLimit(
    Array.from({ length: POKEDEX_LIMIT }, (_, i) => i + 1),
    16,
    loadPokemon,
  );
  return cache;
}

export const padId = (id: number) => `#${String(id).padStart(4, '0')}`;
export const statTotal = (p: Pokemon) => p.stats.reduce((sum, s) => sum + s.value, 0);
