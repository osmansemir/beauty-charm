import type { Category } from "./portfolio";

/**
 * Every photo on the site lives here.
 *
 * To use your own photos: drop the file into `public/portfolio/<category>/`
 * and set `src` to its path, e.g. "/portfolio/bridal/aisha-wedding.jpg".
 * `width` and `height` are the photo's real pixel size (they set the
 * aspect ratio so the page does not jump while images load).
 */
export type PortfolioImage = {
  id: string;
  src: string;
  alt: string;
  category: Category;
  width: number;
  height: number;
  /** Shown in the "Featured work" grid on the home page. */
  featured?: boolean;
  /** Shown in the moving photo strip at the top of the home page. */
  hero?: boolean;
};

// PLACEHOLDER photos from Unsplash, to be replaced with Meryem's own work.
const U = {
  a: "https://images.unsplash.com/photo-1594465919760-441fe5908ab0",
  b: "https://images.unsplash.com/photo-1596205521983-9c372fb3d4f1",
  c: "https://images.unsplash.com/photo-1611826585949-b0ccabd2c1a4",
  d: "https://images.unsplash.com/photo-1568918803912-933d961baa1a",
  e: "https://images.unsplash.com/photo-1617655345937-95fafc9013f3",
};

export const images: PortfolioImage[] = [
  { id: "bridal-1", src: U.d, alt: "Bridal makeup with luminous skin and soft lashes", category: "bridal", width: 1200, height: 1600, featured: true, hero: true },
  { id: "bridal-2", src: U.e, alt: "Classic bridal look with defined eyes", category: "bridal", width: 1200, height: 1500 },
  { id: "bridal-3", src: U.a, alt: "Radiant bride-to-be portrait", category: "bridal", width: 1200, height: 1200 },
  { id: "glam-1", src: U.c, alt: "Full glam with sculpted cheeks and lashes", category: "glam", width: 1200, height: 1600, featured: true, hero: true },
  { id: "glam-2", src: U.b, alt: "Evening glam with a bold lip", category: "glam", width: 1200, height: 1500 },
  { id: "glam-3", src: U.d, alt: "Soft glam close-up", category: "glam", width: 1200, height: 1200 },
  { id: "editorial-1", src: U.a, alt: "Camera-ready editorial makeup", category: "editorial", width: 1200, height: 1600, featured: true, hero: true },
  { id: "editorial-2", src: U.c, alt: "Editorial beauty portrait", category: "editorial", width: 1200, height: 1500 },
  { id: "editorial-3", src: U.e, alt: "Campaign beauty shot", category: "editorial", width: 1200, height: 900 },
  { id: "events-1", src: U.b, alt: "Special-event makeup for an evening celebration", category: "events", width: 1200, height: 1600, featured: true, hero: true },
  { id: "events-2", src: U.d, alt: "Henna-night makeup look", category: "events", width: 1200, height: 1500 },
  { id: "events-3", src: U.a, alt: "Gala makeup with glowing skin", category: "events", width: 1200, height: 1200 },
  { id: "natural-1", src: U.e, alt: "Natural, skin-first makeup", category: "natural", width: 1200, height: 1600, featured: true, hero: true },
  { id: "natural-2", src: U.c, alt: "Fresh everyday makeup", category: "natural", width: 1200, height: 1500 },
  { id: "natural-3", src: U.b, alt: "Minimal makeup with a soft flush", category: "natural", width: 1200, height: 1200, featured: true },
  { id: "portrait", src: U.e, alt: "Portrait of Meryem Osman, makeup artist", category: "natural", width: 1200, height: 1500 },
];

/** Images that belong in the public portfolio (excludes the About portrait). */
export const portfolioImages = images.filter((img) => img.id !== "portrait");

/**
 * Returns an image URL sized for `width` CSS pixels.
 * Unsplash URLs get resize parameters; local files are returned as-is.
 */
export function imageUrl(img: PortfolioImage, width: number) {
  if (!img.src.startsWith("https://images.unsplash.com/")) return img.src;
  const height = Math.round((width * img.height) / img.width);
  return `${img.src}?w=${width}&h=${height}&fit=crop&q=75&auto=format`;
}

/** A srcSet for remote (Unsplash) images; local images use their single file. */
export function imageSrcSet(img: PortfolioImage, widths = [400, 800, 1200]) {
  if (!img.src.startsWith("https://images.unsplash.com/")) return undefined;
  return widths.map((w) => `${imageUrl(img, w)} ${w}w`).join(", ");
}
