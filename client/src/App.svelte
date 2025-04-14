<script>
  import { getLists } from "./lib/services/list.service";
  import { getCards } from "./lib/services/card.service";
  import { listState } from "./lib/state.svelte";
  import { onMount } from "svelte";
  import List from "./lib/components/List.svelte";

  onMount(() => {
    getLists().then((lists) => {
      lists.forEach((list) => {
        getCards(list.id).then((cards) => {
          list.cards = cards;
          listState.lists.push(list);
        });
      });
      console.log(lists);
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
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
    {#each listState.lists as list}
      <List {list} />
    {/each}
  </div>
</section>
