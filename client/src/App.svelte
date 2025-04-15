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
          list.cards = cards;
          return list;
        })
      );

      Promise.all(promises).then((completedLists) => {
        // Trier les listes par la propriété position
        lists = completedLists.sort((a, b) => a.position - b.position);
        console.log(lists);
      });
    });
  });
</script>

<h1>O'kanban</h1>

<section class="container mx-auto">
  <div class="flex justify-between mt-4">
    <button class="bg-blue-500 text-white px-4 py-2 rounded">Add List</button>
    <button class="bg-green-500 text-white px-4 py-2 rounded"
      >Save Changes</button
    >
  </div>
  <div
    use:dndzone={{ items: lists, type: "list" }}
    onconsider={(e) => {
      lists = e.detail.items;
    }}
    onfinalize={(e) => {
      lists = e.detail.items;

      lists.forEach((list) => {
        list.position = lists.indexOf(list) + 1; // Update the position based on the new order

        updateList(list);
      });
    }}
    class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4"
  >
    {#each lists as list (list.id)}
      <List {list} />
    {/each}
  </div>
</section>
