import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";

export default defineConfig({
  output: "server",
  adapter: vercel({
    imageService: true,
  }),
  integrations: [sitemap()],
  site: process.env.PUBLIC_SITE_URL ?? "https://kikishouse.example",
  vite: {
    build: {
      cssMinify: "lightningcss",
    },
  },
});
