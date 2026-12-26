import { defineConfig } from "astro/config";
import { localPatrolModel } from "./tools/patrol/local-model.mjs";
export default defineConfig({
  vite: {
    plugins: [localPatrolModel("g1"),localPatrolModel("a3")],
    optimizeDeps: {
      include: [
        "onnxruntime-web/webgpu",
        "three",
        "three/addons/controls/OrbitControls.js",
      ],
    },
  },
  devToolbar: { enabled: false },
  site: "https://omega-i.github.io",
  output: "static",
  trailingSlash: "always",
});
