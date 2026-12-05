export type Testimonial = {
  quote: string;
  name: string;
  /** e.g. "Bride, Dubai" */
  context: string;
  /** true = invented sample text, shown with a "Sample review" badge. */
  placeholder?: boolean;
};

/** Real client reviews (with their permission). Shown on the live site. */
const realTestimonials: Testimonial[] = [];

// PLACEHOLDER: invented sample text, shown on the site (including the live
// site) with a "Sample review" badge until real reviews replace them.
// Delete this list once realTestimonials has entries.
const placeholderTestimonials: Testimonial[] = [
  {
    quote:
      "My makeup looked exactly like me, just glowing. It lasted from the morning photos until the last dance.",
    name: "Sample client",
    context: "Bride, Dubai",
    placeholder: true,
  },
  {
    quote:
      "Calm, professional and so talented. Every photo from the shoot came out camera-ready.",
    name: "Sample client",
    context: "Photoshoot",
    placeholder: true,
  },
  {
    quote:
      "She listened to what I wanted for my henna night and made it even better than I imagined.",
    name: "Sample client",
    context: "Henna night",
    placeholder: true,
  },
];

export const testimonials: Testimonial[] = [...realTestimonials, ...placeholderTestimonials];
