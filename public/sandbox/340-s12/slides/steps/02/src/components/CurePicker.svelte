<!-- slide:file -->
<script>
  let { berries } = $props();
  let need = $state('');
  const match = $derived(berries.find((berry) => berry.cures === need));
</script>

<label for="need">What does your Pokémon need curing of?</label>
<select id="need" bind:value={need}>
  <option value="">Choose one</option>
  {#each berries as berry}
    <option value={berry.cures}>{berry.cures}</option>
  {/each}
</select>
<p aria-live="polite">
  {#if match}
    Carry a <a href={match.href}>{match.name}</a>.
  {/if}
</p>
<!-- /slide:file -->
