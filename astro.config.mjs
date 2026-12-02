import { defineConfig, passthroughImageService } from "astro/config";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
import keystatic from "@keystatic/astro";

export default defineConfig({
  site: "https://life-line-trainingen.nl",
  output: "server",
  vite: { build: { assetsInlineLimit: 0 } },
  image: {
    service: passthroughImageService(),
    endpoint: { entrypoint: "./src/lib/disabled-image-endpoint.ts" },
  },
  adapter: vercel(),
  integrations: [react(), keystatic()],
});
