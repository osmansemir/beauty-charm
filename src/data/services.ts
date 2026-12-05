import type { Category } from "./portfolio";

export type Service = {
  slug: string;
  name: string;
  /** One or two sentences, shown on cards. */
  summary: string;
  /** Longer text for the service page. Paragraphs separated by blank lines. */
  description: string;
  /** e.g. "60–90 min" */
  duration: string;
  /** Starting price in AED. `null` shows "Price on request". */
  priceFrom: number | null;
  includes: string[];
  /** An id from src/data/images.ts */
  coverImageId: string;
  /** Portfolio category used for the mini gallery on the service page. */
  galleryCategory: Category;
  /** Hidden from the site while true (e.g. not yet confirmed). */
  draft?: boolean;
};

// TODO(Meryem): confirm prices (AED), durations and what each service includes.
const allServices: Service[] = [
  {
    slug: "bridal",
    name: "Bridal",
    summary:
      "A trial session and a wedding-day look built to last from the first photo to the last dance.",
    description:
      "Your wedding look starts with a trial session, where we talk through your dress, jewellery, hair and the feeling you want to have on the day, then try the look on your skin.\n\nOn the day I focus on long-wear skin preparation and lashes, so your makeup stays fresh through the ceremony, photos and celebration. I can come to your home, hotel or venue anywhere in the UAE.",
    duration: "Trial 90 min · Wedding day 2–3 hours",
    priceFrom: null,
    includes: [
      "Consultation and trial session",
      "Long-wear skin preparation",
      "Lashes",
      "Touch-up essentials for the day",
      "On-location service (optional)",
    ],
    coverImageId: "bridal-1",
    galleryCategory: "bridal",
  },
  {
    slug: "special-events",
    name: "Special Events",
    summary:
      "Engagements, henna nights, galas, Eid and parties: a look made for the occasion.",
    description:
      "From engagements and henna nights to galas, Eid gatherings and birthdays, I create a look that suits the event, your outfit and the lighting you'll be in.\n\nTell me about the occasion and I'll suggest a look, or bring your own inspiration and we'll make it yours.",
    duration: "60–90 min",
    priceFrom: null,
    includes: ["Skin preparation", "Full face makeup", "Lashes", "Setting for long wear"],
    coverImageId: "events-1",
    galleryCategory: "events",
  },
  {
    slug: "full-face-with-lashes",
    name: "Full Face with Lashes",
    summary: "Soft glam to full glam for any occasion, finished with lashes.",
    description:
      "A complete makeup look for any occasion, from soft, skin-first glam to a full evening look with sculpted cheeks and a defined eye. Lashes are always included.",
    duration: "60–75 min",
    priceFrom: null,
    includes: ["Skin preparation", "Full face makeup", "Lashes"],
    coverImageId: "glam-1",
    galleryCategory: "glam",
  },
  {
    slug: "photoshoot-editorial",
    name: "Photoshoot & Editorial",
    summary:
      "Camera-ready makeup for shoots, campaigns and content creators.",
    description:
      "Makeup for the camera is different from makeup for the room. I prepare skin and choose textures that read well under studio light and natural light alike, and I adjust the look between set-ups.\n\nI have worked on campaigns for luxury beauty brands and fashion events in Dubai, and I'm happy to work from a moodboard or brief.",
    duration: "From 60 min, half and full days available",
    priceFrom: null,
    includes: [
      "Look planning from your brief or moodboard",
      "Camera-ready skin preparation",
      "Full face makeup",
      "On-set touch-ups",
    ],
    coverImageId: "editorial-1",
    galleryCategory: "editorial",
  },
  {
    // TODO(Meryem): confirm whether lessons are offered, then remove `draft`.
    slug: "makeup-lesson",
    name: "Makeup Lesson",
    summary:
      "A personal one-to-one lesson to learn a look that works for your face and your routine.",
    description:
      "Learn the techniques I use every day, on your own face and with your own products. We'll go through skin preparation, base, eyes and lashes, and build a routine you can repeat at home.",
    duration: "90–120 min",
    priceFrom: null,
    includes: [
      "Review of your makeup bag",
      "Step-by-step tutorial on your face",
      "Personal product list",
    ],
    coverImageId: "natural-1",
    galleryCategory: "natural",
    draft: true,
  },
];

export const services = allServices.filter((s) => !s.draft);

export function getService(slug: string | undefined) {
  return services.find((s) => s.slug === slug);
}

export function formatPrice(priceFrom: number | null) {
  return priceFrom === null
    ? "Price on request"
    : `From AED ${priceFrom.toLocaleString("en-AE")}`;
}
