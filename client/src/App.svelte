<script>
  import { getLists, updateList } from "./lib/services/list.service";
  import { getCards } from "./lib/services/card.service";
  import { onMount } from "svelte";
  import List from "./lib/components/List.svelte";
  import { dndzone } from "svelte-dnd-action";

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
    <button class="bg-blue-500 text-white px-4 py-2 rounded">Add List</button>
  </div>
  <div
    use:dndzone={{ items: lists, type: "list" }}
    onconsider={handleConsider}
    onfinalize={handleDrop}
    class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4"
  >
    {#each lists as list (list.id)}
      <List {lists} {list} />
    {/each}
  </div>
</section>
