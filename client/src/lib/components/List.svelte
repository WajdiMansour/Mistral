<script>
  import Card from "./Card.svelte";

  let { list } = $props();
</script>

<div>
  <div class="flex justify-between items-center">
    <div>
      <h2>{list.title}</h2>
    </div>
    <div>
      <button class="bg-blue-500 text-white px-2 py-1 rounded">
        Add Card
      </button>
      <button class="bg-red-500 text-white px-2 py-1 rounded">
        Delete List
      </button>
      <button class="bg-yellow-500 text-white px-2 py-1 rounded">
        Edit List
      </button>
    </div>
  </div>
  <div class="flex flex-col gap-2 mt-2">
    {#each list.cards as card}
      <Card {card} />
    {/each}
  </div>
</div>
