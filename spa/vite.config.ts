import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { join } from "node:path";

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      "@": join(__dirname, "src"),
      styles: join(__dirname, "src/styles"),
    },
  },
  server: {
    port: 3000,
  },
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 2000,
  },
});
