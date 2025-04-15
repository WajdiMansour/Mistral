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
    <div class="modal-action">
      {#if type === "add"}
        <form onsubmit={handleConfirm}>
          <input
            type="text"
            name="text"
            placeholder={`Nom de la ${entity}`}
            required
          />
          <button>Ajouter</button>
        </form>
        <form method="dialog">
          <button>Annuler</button>
        </form>
      {:else if type === "update"}
        <form onsubmit={handleConfirm}>
          <input type="text" name="text" value={content.text} required />
          <button>Modifier</button>
        </form>
        <form method="dialog">
          <button>Annuler</button>
        </form>
      {:else}
        <form method="dialog">
          <button onclick={handleConfirm}>Oui</button>
          <!-- if there is a button in form, it will close the modal -->
          <button class="btn">Annuler</button>
        </form>
      {/if}
    </div>
  </div>
</dialog>
