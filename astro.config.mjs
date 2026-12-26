import { defineConfig } from "astro/config";
export default defineConfig({
  vite: {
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
