import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [reactRouter()],
  define: {
    // Shown in the footer as "Last updated". Fixed at build time so the
    // pre-rendered HTML and the browser agree.
    __BUILD_MONTH__: JSON.stringify(new Date().toISOString().slice(0, 7)),
  },
});
