import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { testimonials } from "@/data/testimonials";

/** Hidden entirely until there is at least one testimonial to show. */
function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="container-page py-16 md:py-24" aria-labelledby="testimonials-title">
      <SectionHeading eyebrow="Kind words" title={<span id="testimonials-title">From my clients</span>} />
      <ul className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal as="li" key={i} delay={i * 100}>
            <figure className="relative flex h-full flex-col bg-white p-7 ring-1 ring-ink/5">
              {t.placeholder && (
                <span className="absolute top-3 right-3 rounded-full bg-ink px-2 py-0.5 text-xs text-white">
                  Placeholder (dev only)
                </span>
              )}
              <span aria-hidden className="font-serif text-6xl leading-none text-blush-deep">“</span>
              <blockquote className="flex-1 font-serif text-lg italic">{t.quote}</blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="font-semibold">{t.name}</span>
                <span className="text-ink-soft"> · {t.context}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export default Testimonials;
