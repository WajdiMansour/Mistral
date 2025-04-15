<script>
  let { card } = $props();
</script>

<div
  class="bg-white shadow-md rounded-lg p-4 border border-2"
  style="border-color: {card.color}"
>
  <p class="text-gray-700">{card.content}</p>
</div>
