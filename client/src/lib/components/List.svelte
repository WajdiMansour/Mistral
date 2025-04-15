<script>
  import Card from "./Card.svelte";
  import { dndzone } from "svelte-dnd-action";

  let { list } = $props();
</script>

<div class="bg-gray-100 shadow-md rounded-lg p-4 border border-2">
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
  <div
    use:dndzone={{ items: list.cards, type: "card" }}
    onconsider={(e) => {
      list.cards = e.detail.items;
    }}
    onfinalize={(e) => {
      list.cards = e.detail.items;
    }}
    class="flex flex-col gap-2 mt-2"
  >
    {#each list.cards as card (card.id)}
      <Card {card} />
    {/each}
  </div>
</div>
