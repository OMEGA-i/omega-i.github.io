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
  redirects: {
    ...Object.fromEntries(["en","zh"].flatMap(lang => [["joystick","omega-steer"],["supermimickit","omega-tracker"]].map(([old,next])=>["/"+lang+"/reports/"+old+"/","/"+lang+"/reports/"+next+"/"])))
  },
  devToolbar: { enabled: false },
  site: "https://omega-i.github.io",
  output: "static",
  trailingSlash: "always",
});
