import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  // Permet de modifier le port du front
  // server: {
  //   port: 3001
  // },
  plugins: [svelte(), tailwindcss()],
});
