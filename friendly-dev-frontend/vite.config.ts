import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import devtoolsJson from 'vite-plugin-devtools-json';

export default defineConfig({
  // Expose SITE_URL (used for canonical, Open Graph and sitemap URLs) alongside VITE_* vars.
  envPrefix: ["VITE_", "SITE_URL"],
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths(),devtoolsJson()],
});
