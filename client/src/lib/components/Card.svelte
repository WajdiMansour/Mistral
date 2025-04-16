<script>
  import { Trash2, Pen } from "@lucide/svelte";
  import Modal from "./Modal.svelte";
  import { deleteCard, updateCard } from "../services/card.service";
  import Markdown from "svelte-exmarkdown";

  let { card, list } = $props();

  let hovered = $state(false);

  const editCard = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const text = formData.get("text");

    updateCard({ id: card.id, content: text });

    card.content = text; // Update the card content in the local state

    e.target.reset();

    const modal = document.getElementById(`modal-edit-card-${card.id}`);
    modal.close(); // Close the modal after adding the card
  };

  const handleDeleteCard = () => {
    list.cards = list.cards.filter((c) => c.id !== card.id); // Remove the deleted card from the local state

    deleteCard(card.id); // Call the deleteCard function to remove it from the server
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
  class="bg-white shadow-md rounded-lg p-4 flex justify-between items-center"
>
  <div class="markdown-body">
    <Markdown md={card.content} />
  </div>
  <div class={`flex gap-2 ${hovered ? "opacity-100" : "opacity-0"}`}>
    <button
      onclick={() => {
        const modal = document.getElementById(`modal-edit-card-${card.id}`);
        modal.showModal();
      }}
      class="bg-yellow-500 text-white px-2 py-1 rounded"
    >
      <Pen />
    </button>
    <Modal
      modalId={`edit-card-${card.id}`}
      msg=""
      handleConfirm={editCard}
      type="update"
      entity="carte"
      content={{ text: card.content }}
    />
    <button
      onclick={() => {
        const modal = document.getElementById(
          `modal-confirm-delete-card-${card.id}`
        );
        modal.showModal();
      }}
      class="bg-red-500 text-white px-2 py-1 rounded"
    >
      <Trash2 />
    </button>
    <Modal
      modalId={`confirm-delete-card-${card.id}`}
      msg="Confirmez que vous souhaitez supprimer cette carte"
      handleConfirm={handleDeleteCard}
    />
  </div>
</div>
