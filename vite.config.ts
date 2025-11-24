import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  return {
    plugins: [react()],
    build: {
      outDir: "./dist",
      target: "esnext",
      minify: false,
    },
    optimizeDeps: {
      esbuildOptions: {
        target: "esnext",
      },
    },
    worker: {
      format: "es",
    },
  };
});
