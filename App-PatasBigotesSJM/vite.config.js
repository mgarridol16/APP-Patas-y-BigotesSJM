import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, "index.html"),
        instalaciones: resolve(import.meta.dirname, "src/html/instalaciones.html"),
        tareas: resolve(import.meta.dirname, "src/html/tareas.html"),
        adoptar: resolve(import.meta.dirname, "src/html/adoptar.html"),
        darAdopcion: resolve(import.meta.dirname, "src/html/dar-adopcion.html"),
      },
    },
  },
});
