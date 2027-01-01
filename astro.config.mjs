// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://gauravvala.vercel.app/",
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    react(),
    // Blog posts canonicalize to their DEV.to originals, so keep them out of
    // the sitemap to avoid submitting non-canonical URLs.
    sitemap({
      filter: (page) => !new URL(page).pathname.startsWith("/posts/"),
    }),
  ],
});
