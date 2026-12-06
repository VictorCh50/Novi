import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import netlify from "@netlify/vite-plugin-tanstack-start";

export default defineConfig({
  plugins: [
    tsConfigPaths(),
    // src/server.ts wraps the TanStack Start server entry with a friendly SSR error page.
    tanstackStart({ server: { entry: "server" } }),
    netlify(),
    viteReact(),
    tailwindcss(),
  ],
});
