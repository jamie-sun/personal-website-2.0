import type { ImageMetadata } from "astro";
import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "../../keystatic.config";

// Reads the JSON files Keystatic edits (src/content), typed from keystatic.config.ts.
export const reader = createReader(process.cwd(), keystaticConfig);

type Singletons = typeof reader.singletons;

/** Read a singleton, failing the build loudly if its file is missing or invalid. */
export async function getSingleton<K extends keyof Singletons>(key: K) {
  const data = await reader.singletons[key].read();
  if (!data) throw new Error(`Missing content: src/content/${String(key)}.json`);
  return data as NonNullable<Awaited<ReturnType<Singletons[K]["read"]>>>;
}

// Keystatic stores image fields as "/src/assets/...": map those to Astro image imports
// so they're optimised at build time.
const images = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/**/*.{png,jpg,jpeg,webp,avif,gif}",
  { eager: true },
);

export function resolveImage(path: string): ImageMetadata {
  const image = images[path];
  if (!image) throw new Error(`Image not found: ${path}`);
  return image.default;
}
