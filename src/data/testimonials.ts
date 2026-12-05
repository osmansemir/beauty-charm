export type Testimonial = {
  quote: string;
  name: string;
  /** e.g. "Bride, Dubai" */
  context: string;
  /**
   * true = invented sample text. Placeholders only appear in local
   * development (npm run dev), never on the live site.
   */
  placeholder?: boolean;
};

// PLACEHOLDER: replace with real client reviews (with their permission),
// then delete `placeholder: true` from each one.
const allTestimonials: Testimonial[] = [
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

export const testimonials = allTestimonials.filter(
  (t) => !t.placeholder || import.meta.env.DEV,
);
