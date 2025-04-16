<script>
  let { modalId, msg, handleConfirm, type, entity, content } = $props();
</script>

<!-- Open the modal using ID.showModal() method -->
<dialog id={`modal-${modalId}`} class="modal">
  <div class="modal-box">
    <h3 class="text-lg font-bold">
      {#if type === "add"}
        Ajouter {entity}
      {:else if type === "delete"}
        Supprimer {entity}
      {:else if type === "update"}
        Mettre à jour {entity}
      {/if}
    </h3>
    <p class="py-4">{msg}</p>
    <div class="modal-action justify-center">
      {#if type === "add"}
        <div class="flex flex-col gap-2">
          <form onsubmit={handleConfirm}>
            {#if entity === "liste"}
              <input
                type="text"
                name="text"
                class="input mb-4"
                placeholder={entity === "liste"
                  ? `Nom de la liste`
                  : `Contenu de la carte`}
                required
              />
            {:else}
              <textarea class="textarea" name="text"></textarea>
            {/if}
            <div class="flex justify-center">
              <button class="bg-blue-500 text-white px-2 py-1 rounded"
                >Ajouter</button
              >
            </div>
          </form>
          <form method="dialog">
            <div class="flex justify-center">
              <button class="bg-red-500 text-white px-2 py-1 rounded"
                >Annuler</button
              >
            </div>
          </form>
        </div>
      {:else if type === "update"}
        <div class="flex flex-col gap-2">
          <form onsubmit={handleConfirm}>
            {#if entity === "liste"}
              <input
                type="text"
                name="text"
                value={content.text}
                class="input mb-4"
                required
              />
            {:else}
              <textarea class="textarea" name="text">{content.text}</textarea>
            {/if}
            <div class="flex justify-center">
              <button class="bg-blue-500 text-white px-2 py-1 rounded"
                >Modifier</button
              >
            </div>
          </form>
          <form method="dialog">
            <div class="flex justify-center">
              <button class="bg-red-500 text-white px-2 py-1 rounded"
                >Annuler</button
              >
            </div>
          </form>
        </div>
      {:else}
        <div class="flex flex-col gap-2">
          <form method="dialog">
            <div class="flex justify-center gap-2">
              <button
                class="bg-blue-500 text-white px-2 py-1 rounded"
                onclick={handleConfirm}>Oui</button
              >
              <!-- if there is a button in form, it will close the modal -->
              <button class="bg-red-500 text-white px-2 py-1 rounded"
                >Annuler</button
              >
            </div>
          </form>
        </div>
      {/if}
    </div>
  </div>
</dialog>
