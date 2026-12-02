<!-- slide:file -->
<script>
  let name = $state('');
  let berry = $state(null);
  let message = $state('');

  async function lookUp(event) {
    event.preventDefault();
    berry = null;
    message = 'Looking it up…';
    const id = name.trim().toLowerCase();
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/berry/${id}`);
      if (!response.ok) {
        message = `PokéAPI has no berry called "${id}".`;
        return;
      }
      berry = await response.json();
      message = '';
    } catch {
      message = "PokéAPI didn't answer. Try again in a moment.";
    }
  }
</script>

<form onsubmit={lookUp}>
  <label for="berry-name">Berry name</label>
  <input id="berry-name" bind:value={name} placeholder="oran" required>
  <button>Look it up</button>
</form>
<p aria-live="polite">{message}</p>
{#if berry}
  <p>
    <strong>{berry.name}</strong>: {berry.firmness.name}, {berry.size} mm,
    each growth stage takes {berry.growth_time} hours.
  </p>
{/if}
<!-- /slide:file -->
