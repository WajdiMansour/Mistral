<script>
  import { updateCard } from "../services/card.service";
  import Card from "./Card.svelte";
  import { dndzone } from "svelte-dnd-action";

  let { list, lists } = $props();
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
      const cardId = e.detail.info.id; // Get the ID of the card being moved

      // find the card in the lists
      const listHoldingCard = lists.find((list) =>
        list.cards.find((card) => card.id === cardId)
      );

      const card = listHoldingCard.cards.find((card) => card.id === cardId);

      list.cards = e.detail.items;
      // if in the same list as before, update the positions of the cards in the list
      if (card.list_id === listHoldingCard.id) {
        list.cards.forEach((card) => {
          card.position = list.cards.indexOf(card) + 1; // Update the position based on the new order
          updateCard(card);
        });
      } else {
        // if in a different list, update the positions of the cards of the original list and the new list
        const originalList = lists.find((list) => list.id === card.list_id);
        originalList.cards = originalList.cards.filter((c) => c.id !== cardId);
        originalList.cards.forEach((card) => {
          card.position = originalList.cards.indexOf(card) + 1; // Update the position based on the new order
          updateCard(card);
        });
        card.list_id = listHoldingCard.id;

        listHoldingCard.cards.forEach((card) => {
          card.position = listHoldingCard.cards.indexOf(card) + 1; // Update the position based on the new order
          updateCard(card);
        });
      }
    }}
    class="flex flex-col gap-2 mt-2 min-h-[50px]"
  >
    {#each list.cards as card (card.id)}
      <Card {card} />
    {/each}
  </div>
</div>
