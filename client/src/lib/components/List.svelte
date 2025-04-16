<script>
  import { createCard, updateCard } from "../services/card.service";
  import Card from "./Card.svelte";
  import Modal from "./Modal.svelte";
  import { dndzone } from "svelte-dnd-action";
  import { Plus, Trash2, Pen } from "@lucide/svelte";
  import { deleteList, updateList } from "../services/list.service";

  let { list, lists = $bindable() } = $props();

  let hovered = $state(false);

  const handleDeleteList = () => {
    lists = lists.filter((l) => l.id !== list.id); // Remove the deleted list from the local state

    deleteList(list.id);
  };

  const editList = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const text = formData.get("text");

    updateList({ id: list.id, title: text });

    list.title = text; // Update the list title in the local state

    e.target.reset();

    const modal = document.getElementById(`modal-edit-list-${list.id}`);
    modal.close(); // Close the modal after adding the list
  };

  const handleConsider = (e) => {
    list.cards = e.detail.items; // Update the lists with the new order
  };

  const handleDrop = (e) => {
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
  };

  const addCard = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const text = formData.get("text");

    const card = await createCard({
      content: text,
      position: list.cards.length + 1,
      list_id: list.id,
    });

    list.cards.push({
      id: card.id, // Temporary ID, should be replaced with the actual ID from the server
      content: text,
      position: lists.length + 1, // Position based on the current length of the cards array
    });

    e.target.reset();

    const modal = document.getElementById(`modal-add-card-${list.id}`);
    modal.close(); // Close the modal after adding the list
  };
</script>

<div
  onmouseover={() => {
    hovered = true;
  }}
  onfocus={() => {
    hovered = true;
  }}
  onblur={() => {
    hovered = false;
  }}
  onmouseout={() => {
    hovered = false;
  }}
  role="list"
  class="bg-gray-100 shadow-md rounded-lg p-4 border border-2 min-w-[500px]"
>
  <div class="flex justify-between items-center">
    <div>
      <h2>
        {list.title}
      </h2>
    </div>
    <div class={`flex gap-2 ${hovered ? "opacity-100" : "opacity-0"}`}>
      <button
        onclick={() => {
          const modal = document.getElementById(`modal-edit-list-${list.id}`);
          modal.showModal();
        }}
        class="bg-yellow-500 text-white px-2 py-1 rounded"
      >
        <Pen />
      </button>
      <button
        onclick={() => {
          const modal = document.getElementById(
            `modal-confirm-delete-list-${list.id}`
          );
          modal.showModal();
        }}
        class="bg-red-500 text-white px-2 py-1 rounded"
      >
        <Trash2 />
      </button>
      <button
        onclick={() => {
          const modal = document.getElementById(`modal-add-card-${list.id}`);
          modal.showModal();
        }}
        class="flex bg-blue-500 text-white px-2 py-1 rounded"
      >
        <Plus /> Add Card
      </button>
    </div>
  </div>
  <Modal
    modalId={`edit-list-${list.id}`}
    msg=""
    handleConfirm={editList}
    type="update"
    entity="liste"
    content={{ text: list.title }}
  />
  <Modal
    modalId={`confirm-delete-list-${list.id}`}
    msg="Confirmez que vous souhaitez supprimer cette liste"
    handleConfirm={handleDeleteList}
  />
  <Modal
    modalId={`add-card-${list.id}`}
    msg=""
    handleConfirm={addCard}
    type="add"
    entity="carte"
    content={{}}
  />
  <div
    use:dndzone={{ items: list.cards, type: "card" }}
    onconsider={handleConsider}
    onfinalize={handleDrop}
    class="flex flex-col gap-2 mt-2 min-h-[50px]"
  >
    {#each list.cards as card (card.id)}
      <Card {list} {card} />
    {/each}
  </div>
</div>
