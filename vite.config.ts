import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";

// GitHub Pages serves the site under /<repo>/; the deploy workflow sets BASE_PATH to that.
const base = process.env["BASE_PATH"] ? `${process.env["BASE_PATH"]}/` : "/";

export default defineConfig({
  base,
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    // Pages has no server: every route is rendered to an HTML file at build time.
    tanstackStart({
      prerender: { enabled: true, crawlLinks: true },
      // GitHub Pages serves 404.html for unknown addresses. The app shell goes there, and the
      // router then shows its own not-found page in the browser.
      spa: { enabled: true, prerender: { outputPath: "/404.html" } },
    }),
    viteReact(),
  ],
});
