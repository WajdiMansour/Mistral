<script>
  import {
    createList,
    getLists,
    updateList,
  } from "./lib/services/list.service";
  import { getCards } from "./lib/services/card.service";
  import { onMount } from "svelte";
  import List from "./lib/components/List.svelte";
  import { dndzone } from "svelte-dnd-action";
  import Modal from "./lib/components/Modal.svelte";

  let lists = $state([]);

  onMount(() => {
    getLists().then((fetchedLists) => {
      const promises = fetchedLists.map((list) =>
        getCards(list.id).then((cards) => {
          list.cards = cards.sort((a, b) => a.position - b.position); // Trier les cartes par la propriété position
          return list;
        })
      );

      Promise.all(promises).then((completedLists) => {
        // Trier les listes par la propriété position
        lists = completedLists.sort((a, b) => a.position - b.position);
      });
    });
  });

  const addList = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const text = formData.get("text");

    createList({ title: text, position: lists.length + 1 });

    lists.push({
      id: Date.now(), // Temporary ID, should be replaced with the actual ID from the server
      title: text,
      position: lists.length + 1, // Position based on the current length of the lists array
      cards: [],
    });

    const modal = document.getElementById(`modal-add-list`);
    modal.close(); // Close the modal after adding the list
  };

  const handleConsider = (e) => {
    lists = e.detail.items;
  };

  const handleDrop = (e) => {
    lists = e.detail.items;

    lists.forEach((list) => {
      list.position = lists.indexOf(list) + 1; // Update the position based on the new order

      updateList(list);
    });
  };
</script>

<h1>O'kanban</h1>

<section class="container mx-auto">
  <div class="flex justify-between mt-4">
    <button
      onclick={() => {
        const modal = document.getElementById(`modal-add-list`);
        modal.showModal();
      }}
      class="bg-blue-500 text-white px-4 py-2 rounded">Add List</button
    >
    <Modal
      modalId={`add-list`}
      msg=""
      handleConfirm={addList}
      type="add"
      entity="liste"
      content={{}}
    />
  </div>
  <div
    use:dndzone={{ items: lists, type: "list" }}
    onconsider={handleConsider}
    onfinalize={handleDrop}
    class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4"
  >
    {#each lists as list, i (list.id)}
      <List bind:lists {list} />
    {/each}
  </div>
</section>
