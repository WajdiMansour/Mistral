<script>
  import { Trash2, Pen } from "@lucide/svelte";

  let { card } = $props();
</script>

<div
  class="bg-white shadow-md rounded-lg p-4 border border-2 flex justify-between items-center"
  style="border-color: {card.color}"
>
  <div>
    <p class="text-gray-700">{card.content}</p>
  </div>
  <div>
    <button class="bg-yellow-500 text-white px-2 py-1 rounded">
      <Pen />
    </button>
    <button class="bg-red-500 text-white px-2 py-1 rounded">
      <Trash2 />
    </button>
  </div>
</div>
