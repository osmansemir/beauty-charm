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

  // TODO(Meryem): replace every value below with the real details.
  email: "hello@beautycharm.com",
  phone: "+971 00 000 0000",
  /** International format, digits only, no "+" (used for wa.me links). */
  whatsapp: "971000000000",
  instagram: "beautycharm",
  /** Final public URL, no trailing slash. Also update public/sitemap.xml and public/robots.txt. */
  url: "https://www.beautycharm.ae",
  /** Absolute URL of the image used when the site is shared on social media. */
  ogImage:
    "https://images.unsplash.com/photo-1594465919760-441fe5908ab0?w=1200&h=630&fit=crop&q=80&auto=format",
} as const;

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
