import data from "./home-images.json";

export type HomeImageEntry = {
  /** Final rendered width in CSS pixels. Used to set aspect ratio + max-width. */
  w: number;
  /** Final rendered height in CSS pixels. Used to set aspect ratio + max-width. */
  h: number;
  /** Recommended source asset width to generate at (typically 2x the rendered size). */
  sourceW: number;
  /** Recommended source asset height to generate at (typically 2x the rendered size). */
  sourceH: number;
  /** Alt text for accessibility once a real image is dropped in. */
  alt: string;
  /** AI image-generation prompt. Source-of-truth for batch generation. */
  prompt: string;
  /** Public URL for the final asset. When set, the placeholder renders the real image. */
  src?: string;
  /** CSS object-position for object-cover crops (e.g. "50% 28%"). */
  objectPosition?: string;
};

export const HOME_IMAGES = data as Record<string, HomeImageEntry>;

export type HomeImageId = keyof typeof HOME_IMAGES;
