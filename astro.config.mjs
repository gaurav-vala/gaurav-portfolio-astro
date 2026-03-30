// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  site: "https://gauravvala.vercel.app/", // 👈 replace with your actual deployed URL
  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react()],
});
