<!-- The interactive island on the home page: a search box, a type filter, and the list of Pokémon. -->
<script>
  import { filterPokemon, typesIn } from '../lib/filter.js';

  // The list comes from the page as a prop; this component never fetches anything.
  let { pokemon } = $props();

  const base = import.meta.env.BASE_URL;
  const types = typesIn(pokemon);

  let query = $state('');
  let type = $state('');
  let searchBox;

  let shown = $derived(filterPokemon(pokemon, { query, type }));

  function clearFilters() {
    query = '';
    type = '';
    // The clear button disappears, so move focus somewhere useful.
    searchBox.focus();
  }
</script>

<!-- slide:markup -->
<form class="filters" role="search" onsubmit={(event) => event.preventDefault()}>
  <div class="field">
    <label for="search">Search by name or number</label>
    <input id="search" type="search" autocomplete="off" bind:value={query} bind:this={searchBox} />
  </div>
  <div class="field">
    <label for="type">Type</label>
    <select id="type" bind:value={type}>
      <option value="">All types</option>
      {#each types as option (option)}
        <option value={option}>{option}</option>
      {/each}
    </select>
  </div>
</form>

<p class="count" role="status">Showing {shown.length} of {pokemon.length}</p>

{#if shown.length === 0}
  <div class="empty">
    <p>No Pokémon match your search.</p>
    <button type="button" onclick={clearFilters}>Clear search and type</button>
  </div>
{:else}
  <ul class="grid">
    {#each shown as one (one.id)}
      <li class="card">
        <a href={`${base}pokemon/${one.id}/`}>
          <img src={one.artwork} alt="" width="120" height="120" loading="lazy" />
          <span class="number">{one.number}</span>
          <span class="name">{one.name}</span>
        </a>
        <ul class="types" aria-label="Types">
          {#each one.types as typeName (typeName)}
            <li>{typeName}</li>
          {/each}
        </ul>
      </li>
    {/each}
  </ul>
{/if}
<!-- /slide:markup -->

<style>
  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .field {
    display: flex;
    flex-direction: column;
    flex: 1 1 12rem;
  }

  label {
    font-weight: 600;
  }

  input,
  select,
  button {
    font: inherit;
    padding: 0.5rem;
    border: 1px solid var(--border);
    border-radius: 0.25rem;
    background: var(--background);
    color: var(--text);
  }

  button {
    cursor: pointer;
    background: var(--surface);
  }

  .count {
    color: var(--muted);
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 10rem), 1fr));
    gap: 1rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .card {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 0.75rem;
    border: 1px solid var(--border);
    border-radius: 0.5rem;
    background: var(--surface);
  }

  .card a {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-decoration: none;
    color: var(--text);
  }

  .card a:hover .name {
    text-decoration: underline;
  }

  .number {
    color: var(--muted);
    font-size: 0.875rem;
  }

  .name {
    font-weight: 700;
    color: var(--link);
    overflow-wrap: anywhere;
  }
</style>
