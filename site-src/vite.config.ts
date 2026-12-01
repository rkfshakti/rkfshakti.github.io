// @lovable.dev/vite-tanstack-config already includes tanstackStart, viteReact, tailwindcss, nitro etc. Do not add them manually.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    // Static GitHub Pages hosting: "/" is prerendered to index.html.
    pages: [{ path: "/" }],
    prerender: { enabled: true, autoStaticPathsDiscovery: false },
  },
});
