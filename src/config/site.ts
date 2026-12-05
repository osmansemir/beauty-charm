/**
 * Site-wide settings. Edit this file to change contact details,
 * the business name or the social handles shown across the site.
 */
export const site = {
  name: "Beauty Charm",
  artist: "Meryem Osman",
  firstName: "Meryem",
  tagline: "Makeup Artist · Dubai",
  description:
    "Beauty Charm by Meryem Osman: bridal, special-event and editorial makeup in Dubai, with more than ten years of luxury-beauty experience.",
  city: "Dubai",
  country: "AE",
  serviceArea: "Based in Dubai, available across the UAE",
  languages: ["Arabic", "English"],

  email: "meruasel21@gmail.com",
  phone: "+971 55 828 9101",
  /** International format, digits only, no "+" (used for wa.me links). */
  whatsapp: "971558289101",
  instagram: "glam_by_the_queen",
  linkedin: "https://www.linkedin.com/in/meryem-osman",
  // TODO(Meryem): set the real domain.
  /** Final public URL, no trailing slash. Also update public/sitemap.xml and public/robots.txt. */
  url: "https://www.beautycharm.ae",
  /** Image used when the site is shared on social media (path under public/). */
  ogImage: "/images/photo_41_2026-12-05_17-51-18.jpg",
} as const;

/** Turns a site path like "/images/x.jpg" into a full URL. */
export const absoluteUrl = (path: string) => (path.startsWith("/") ? `${site.url}${path}` : path);

export const instagramUrl = `https://instagram.com/${site.instagram}`;
export const phoneHref = `tel:${site.phone.replace(/[^\d+]/g, "")}`;
export const emailHref = (subject?: string, body?: string) => {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${site.email}${query ? `?${query}` : ""}`;
};

export const defaultWhatsAppMessage = `Hi ${site.firstName}, I'd like to book a makeup appointment.`;

/** Builds a https://wa.me link with an optional prefilled message. */
export function whatsappUrl(message: string = defaultWhatsAppMessage) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
