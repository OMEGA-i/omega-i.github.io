import { defineConfig } from "astro/config";
export default defineConfig({
  vite: {
    // tools/semoco/film.mjs imports the pre-bundled Three.js from the dev server.
    optimizeDeps: { include: ["three"] },
  },
  devToolbar: { enabled: false },
  site: "https://omega-i.github.io",
  output: "static",
  trailingSlash: "always",
});
