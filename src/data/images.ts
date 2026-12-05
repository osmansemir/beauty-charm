import type { Category } from "./portfolio";

/**
 * Every photo on the site lives here.
 *
 * To add a photo: put the file in `public/images/`, run `npm run thumbs` to
 * make its small grid version, then add an entry below. `width` and `height`
 * are the file's real pixel size (they keep the page from jumping while
 * images load). See CONTENT.md for details.
 */
export type PortfolioImage = {
  id: string;
  /** Path under public/, e.g. "/images/my-photo.jpg" */
  src: string;
  /** Describe the look for screen readers and search engines. */
  alt: string;
  category: Category;
  width: number;
  height: number;
  /** Shown in the "Featured work" grid on the home page. */
  featured?: boolean;
  /** Shown in the moving photo strip at the top of the home page. */
  hero?: boolean;
  /** Kept out of the portfolio grids (e.g. the artist's own portrait). */
  hidden?: boolean;
};

export const images: PortfolioImage[] = [
  { id: "meryem", src: "/images/meryem.png", alt: "Portrait of Meryem Osman, makeup artist", category: "natural", width: 800, height: 800, hidden: true },
  { id: "photo-1", src: "/images/photo_1_2026-12-05_17-51-18.jpg", alt: "Glam makeup with a classic red lip and lifted lashes", category: "glam", width: 960, height: 1280, hero: true },
  { id: "photo-2", src: "/images/photo_2_2026-12-05_17-51-18.jpg", alt: "Soft smoky eye with a rosy nude lip", category: "glam", width: 1116, height: 1280 },
  { id: "photo-3", src: "/images/photo_3_2026-12-05_17-51-18.jpg", alt: "Sculpted glam with a satin nude lip", category: "glam", width: 960, height: 1280 },
  { id: "photo-4", src: "/images/photo_4_2026-12-05_17-51-18.jpg", alt: "Polished natural makeup with a soft nude lip", category: "natural", width: 960, height: 1280 },
  { id: "photo-5", src: "/images/photo_5_2026-12-05_17-51-18.jpg", alt: "Evening look with glowing skin and soft definition", category: "events", width: 960, height: 1280 },
  { id: "photo-7", src: "/images/photo_7_2026-12-05_17-51-18.jpg", alt: "Full look for an evening event, styled with a white corset top", category: "events", width: 960, height: 1280 },
  { id: "photo-8", src: "/images/photo_8_2026-12-05_17-51-18.jpg", alt: "Over-the-shoulder view of a glowing evening look", category: "events", width: 960, height: 1280 },
  { id: "photo-9", src: "/images/photo_9_2026-12-05_17-51-18.jpg", alt: "Editorial beauty shot with dewy skin and a flushed cheek", category: "editorial", width: 823, height: 1280, featured: true, hero: true },
  { id: "photo-10", src: "/images/photo_10_2026-12-05_17-51-18.jpg", alt: "Fresh, skin-first editorial makeup with a cropped haircut", category: "editorial", width: 945, height: 1113 },
  { id: "photo-11", src: "/images/photo_11_2026-12-05_17-51-18.jpg", alt: "Fashion editorial look with luminous skin and a headscarf", category: "editorial", width: 912, height: 1075 },
  { id: "photo-12", src: "/images/photo_12_2026-12-05_17-51-18.jpg", alt: "Bronzed glam with a glossy nude lip", category: "glam", width: 960, height: 1280 },
  { id: "photo-13", src: "/images/photo_13_2026-12-05_17-51-18.jpg", alt: "Warm glam with a soft smoky eye and glowing skin", category: "glam", width: 958, height: 1280 },
  { id: "photo-14", src: "/images/photo_14_2026-12-05_17-51-18.jpg", alt: "Soft, natural glam that lets blue eyes stand out", category: "natural", width: 1280, height: 1280, featured: true, hero: true },
  { id: "photo-15", src: "/images/photo_15_2026-12-05_17-51-18.jpg", alt: "Natural makeup with a peach lip and defined brows", category: "natural", width: 958, height: 1280 },
  { id: "photo-16", src: "/images/photo_16_2026-12-05_17-51-18.jpg", alt: "Glam with a deep berry lip and sculpted skin", category: "glam", width: 960, height: 1280 },
  { id: "photo-18", src: "/images/photo_18_2026-12-05_17-51-18.jpg", alt: "Radiant skin with a glossy natural lip", category: "natural", width: 960, height: 1280 },
  { id: "photo-19", src: "/images/photo_19_2026-12-05_17-51-18.jpg", alt: "Winged liner and a bold red lip", category: "glam", width: 958, height: 1280, hero: true },
  { id: "photo-20", src: "/images/photo_20_2026-12-05_17-51-18.jpg", alt: "Smoky blue eye with warm, glowing skin", category: "glam", width: 1106, height: 1280, featured: true, hero: true },
  { id: "photo-21", src: "/images/photo_21_2026-12-05_17-51-18.jpg", alt: "Soft, luminous makeup with a neutral lip", category: "natural", width: 963, height: 1280 },
  { id: "photo-22", src: "/images/photo_22_2026-12-05_17-51-18.jpg", alt: "Fresh, glowy skin with a rosy blush", category: "natural", width: 958, height: 1280 },
  { id: "photo-23", src: "/images/photo_23_2026-12-05_17-51-18.jpg", alt: "Soft glam styled with a black blazer", category: "natural", width: 958, height: 1280 },
  { id: "photo-24", src: "/images/photo_24_2026-12-05_17-51-18.jpg", alt: "Close-up of soft natural makeup and long waves", category: "natural", width: 958, height: 1280 },
  { id: "photo-25", src: "/images/photo_25_2026-12-05_17-51-18.jpg", alt: "Close-up of bronzed glam with a full nude lip", category: "glam", width: 1107, height: 1280 },
  { id: "photo-26", src: "/images/photo_26_2026-12-05_17-51-18.jpg", alt: "Bronzed glam with sculpted cheeks", category: "glam", width: 720, height: 959 },
  { id: "photo-27", src: "/images/photo_27_2026-12-05_17-51-18.jpg", alt: "Matte red lip with a warm, lifted eye", category: "glam", width: 720, height: 1280, hero: true },
  { id: "photo-28", src: "/images/photo_28_2026-12-05_17-51-18.jpg", alt: "Defined brows and a soft pink lip", category: "glam", width: 732, height: 1280 },
  { id: "photo-29", src: "/images/photo_29_2026-12-05_17-51-18.jpg", alt: "Soft glam with a warm brown eye", category: "glam", width: 720, height: 1280 },
  { id: "photo-30", src: "/images/photo_30_2026-12-05_17-51-18.jpg", alt: "Smoky glam with curtain bangs and a nude lip", category: "glam", width: 1113, height: 1280 },
  { id: "photo-31", src: "/images/photo_31_2026-12-05_17-51-18.jpg", alt: "Bronzed glam with a smoky green-toned eye", category: "glam", width: 958, height: 1280 },
  { id: "photo-33", src: "/images/photo_33_2026-12-05_17-51-18.jpg", alt: "Doll-eye lashes with a glossy pink lip", category: "glam", width: 720, height: 1280 },
  { id: "photo-34", src: "/images/photo_34_2026-12-05_17-51-18.jpg", alt: "Glowing skin with a glossy lip and soft lashes", category: "natural", width: 960, height: 1280 },
  { id: "photo-36", src: "/images/photo_36_2026-12-05_17-51-18.jpg", alt: "Classic red lip with a smoky eye", category: "glam", width: 960, height: 1280, featured: true },
  { id: "photo-37", src: "/images/photo_37_2026-12-05_17-51-18.jpg", alt: "Close-up of a classic red lip look", category: "glam", width: 960, height: 1280 },
  { id: "photo-38", src: "/images/photo_38_2026-12-05_17-51-18.jpg", alt: "Pink eyeshadow with fluttery lashes", category: "glam", width: 960, height: 1280 },
  { id: "photo-39", src: "/images/photo_39_2026-12-05_17-51-18.jpg", alt: "Look created at a Charlotte Tilbury brand event", category: "events", width: 963, height: 1280 },
  { id: "photo-40", src: "/images/photo_40_2026-12-05_17-51-18.jpg", alt: "Makeup application at the Charlotte Tilbury Gifting Universe event", category: "events", width: 1170, height: 1239 },
  { id: "photo-41", src: "/images/photo_41_2026-12-05_17-51-18.jpg", alt: "Editorial shoot with a sculptural headpiece and a red off-shoulder dress", category: "editorial", width: 772, height: 1117, featured: true, hero: true },
  { id: "photo-42", src: "/images/photo_42_2026-12-05_17-51-18.jpg", alt: "Fashion editorial with a sweeping purple gown", category: "editorial", width: 853, height: 1280 },
  { id: "photo-43", src: "/images/photo_43_2026-12-05_17-51-18.jpg", alt: "Full-length fashion editorial look in a brown dress", category: "editorial", width: 853, height: 1280 },
  { id: "photo-44", src: "/images/photo_44_2026-12-05_17-51-18.jpg", alt: "Full-length fashion editorial look in a grey knit dress", category: "editorial", width: 853, height: 1280 },
  { id: "photo-46", src: "/images/photo_46_2026-12-05_17-51-18.jpg", alt: "Full-length fashion editorial look in a green dress", category: "editorial", width: 853, height: 1280 },
  { id: "photo-47", src: "/images/photo_47_2026-12-05_17-51-18.jpg", alt: "Editorial close-up with sculpted, matte skin", category: "editorial", width: 720, height: 1080 },
  { id: "photo-49", src: "/images/photo_49_2026-12-05_17-51-18.jpg", alt: "Fashion editorial with a flowing brown skirt", category: "editorial", width: 853, height: 1280 },
  { id: "photo-50", src: "/images/photo_50_2026-12-05_17-51-18.jpg", alt: "Fashion editorial with a corset top and velvet skirt", category: "editorial", width: 853, height: 1280 },
  { id: "photo-51", src: "/images/photo_51_2026-12-05_17-51-18.jpg", alt: "Fashion editorial in an ivory slip dress", category: "editorial", width: 853, height: 1280 },
  { id: "photo-52", src: "/images/photo_52_2026-12-05_17-51-18.jpg", alt: "Fashion editorial in a navy velvet dress", category: "editorial", width: 853, height: 1280 },
  { id: "photo-53", src: "/images/photo_53_2026-12-05_17-51-18.jpg", alt: "Campaign shoot with a fresh, natural finish", category: "editorial", width: 683, height: 565 },
  { id: "photo-54", src: "/images/photo_54_2026-12-05_17-51-18.jpg", alt: "Outdoor campaign shoot with sunlit, natural makeup", category: "editorial", width: 853, height: 1280, hero: true },
  { id: "photo-55", src: "/images/photo_55_2026-12-05_17-51-18.jpg", alt: "Outdoor campaign shoot by the water", category: "editorial", width: 853, height: 1280 },
  { id: "photo-56", src: "/images/photo_56_2026-12-05_17-51-18.jpg", alt: "Lifestyle campaign shoot on a terrace", category: "editorial", width: 853, height: 1280 },
  { id: "photo-61", src: "/images/photo_61_2026-12-05_17-51-18.jpg", alt: "Event makeup with defined eyes and a soft lip", category: "events", width: 720, height: 1280 },
  { id: "photo-62", src: "/images/photo_62_2026-12-05_17-51-18.jpg", alt: "Close-up of event makeup with warm, glowing skin", category: "events", width: 720, height: 1280 },
  { id: "photo-63", src: "/images/photo_63_2026-12-05_17-51-18.jpg", alt: "Soft event glam paired with a beige headscarf", category: "events", width: 960, height: 1280, featured: true },
  { id: "photo-66", src: "/images/photo_66_2026-12-05_17-51-18.jpg", alt: "Smoky eye with a mauve lip", category: "glam", width: 959, height: 1280 },
];

/** Images shown in the public portfolio. */
export const portfolioImages = images.filter((img) => !img.hidden);

/** Path of the 640px WebP thumbnail made by `npm run thumbs`. */
function thumbUrl(img: PortfolioImage) {
  return img.src.replace(/^\/images\/(.+)\.[a-z]+$/i, "/images/thumbs/$1.webp");
}

export const THUMB_WIDTH = 640;

/** The smallest file that still looks sharp at `width` CSS pixels (1x). */
export function imageUrl(img: PortfolioImage, width: number) {
  return width <= THUMB_WIDTH && img.width > THUMB_WIDTH ? thumbUrl(img) : img.src;
}

/** srcSet offering the thumbnail and the original; the browser picks. */
export function imageSrcSet(img: PortfolioImage) {
  if (img.width <= THUMB_WIDTH) return undefined;
  return `${thumbUrl(img)} ${THUMB_WIDTH}w, ${img.src} ${img.width}w`;
}
