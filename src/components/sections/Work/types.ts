/** Serializable image produced at build time by astro:assets getImage(). */
export interface OptimizedImage {
  src: string;
  width: number;
  height: number;
}

/** Project shape passed into the React island (must be JSON-serializable). */
export interface Project {
  name: string;
  slug: string;
  desktopImage: OptimizedImage;
  mobileImage?: OptimizedImage;
  tech: string[];
  description: string[];
  url?: string;
}
