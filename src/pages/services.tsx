import BookingCta from "@/components/booking-cta";
import FaqList from "@/components/faq-list";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import Seo from "@/components/seo";
import ServiceCard from "@/components/service-card";
import { bookingSteps, faqs } from "@/data/faqs";
import { services } from "@/data/services";

function Services() {
  return (
    <>
      <Seo
        title="Services"
        description="Bridal, special-event, full-face and photoshoot makeup in Dubai and across the UAE. See what's included and how to book."
      />
      <section className="container-page py-12 md:py-16">
        <SectionHeading
          as="h1"
          eyebrow="What I do"
          title="Services"
          intro="Every look starts with skin preparation and ends with a finish made to last. Prices depend on the date, location and number of people, so message me for a quote."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal as="li" key={service.slug} delay={i * 100}>
              <ServiceCard service={service} showSummary />
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="bg-blush-soft py-16 md:py-20" aria-labelledby="how-title">
        <div className="container-page">
          <SectionHeading eyebrow="Simple" title={<span id="how-title">How booking works</span>} />
          <ol className="grid gap-6 md:grid-cols-3">
            {bookingSteps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 100} className="bg-white p-7 text-center ring-1 ring-ink/5">
                <span className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-blush font-serif text-xl">
                  {i + 1}
                </span>
                <h3 className="text-xl">{step.title}</h3>
                <p className="mt-2 text-ink-soft">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page max-w-3xl py-16 md:py-20" aria-labelledby="faq-title">
        <SectionHeading eyebrow="Good to know" title={<span id="faq-title">Questions</span>} />
        <FaqList faqs={faqs} />
      </section>

      <BookingCta />
    </>
  );
}

export default Services;
