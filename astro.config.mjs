// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import keystatic from "@keystatic/astro";

// Keystatic runs in local mode: the admin UI (/keystatic) only exists while `astro dev` runs
// and saves straight to the files in src/content. Production builds stay fully static.
const isDev = process.argv.includes("dev");

export default defineConfig({
  integrations: [react(), ...(isDev ? [keystatic()] : [])],
});
