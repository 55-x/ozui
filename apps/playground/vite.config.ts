import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const registry = (path: string) =>
  fileURLToPath(new URL(`../../packages/registry/src/${path}`, import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@/components/ui": registry("ui"),
      "@/components/ai": registry("ai"),
      "@/lib": registry("lib"),
      "@/hooks": registry("hooks"),
    },
  },
});
