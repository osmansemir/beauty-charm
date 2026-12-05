import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import BookingCta from "@/components/booking-cta";
import Hero from "@/components/hero";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import Seo from "@/components/seo";
import ServiceCard from "@/components/service-card";
import Testimonials from "@/components/testimonials";
import { Button } from "@/components/ui/button";
import Photo from "@/components/ui/photo";
import { absoluteUrl, instagramUrl, site } from "@/config/site";
import { about } from "@/data/about";
import { featuredImages, getImage } from "@/data/portfolio";
import { services } from "@/data/services";

function Intro() {
  return (
    <section className="container-page" aria-labelledby="intro-title">
      <Reveal className="grid items-center gap-10 bg-blush px-6 py-12 md:grid-cols-2 md:gap-14 md:px-14 md:py-16">
        <div className="order-2 md:order-1">
          <h2 id="intro-title" className="text-4xl md:text-6xl">
            {about.headline}
          </h2>
          <p className="mt-5 font-serif text-lg leading-relaxed italic">{about.shortBio}</p>
          <Button asChild variant="soft" className="mt-7">
            <Link to="/about">
              More about me <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
        <div className="order-1 mx-auto w-full max-w-xs md:order-2">
          <div className="border-[14px] border-white bg-white shadow-sm">
            <Photo image={getImage(about.portraitImageId)} ratio="4/5" width={600} sizes="320px" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function FeaturedWork() {
  return (
    <section className="container-page py-16 md:py-24" aria-labelledby="featured-title">
      <SectionHeading eyebrow="Portfolio" title={<span id="featured-title">Featured work</span>} />
      <div className="columns-2 gap-3 md:columns-3 md:gap-4">
        {featuredImages.slice(0, 6).map((img, i) => (
          <Reveal key={img.id} delay={(i % 3) * 100} className="mb-3 break-inside-avoid md:mb-4">
            <Link to={`/portfolio?category=${img.category}`} className="group block overflow-hidden">
              <Photo
                image={img}
                ratio={i % 3 === 1 ? "1/1" : "3/4"}
                width={600}
                className="transition-transform duration-700 group-hover:scale-105"
              />
            </Link>
          </Reveal>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Button asChild variant="outline" size="lg">
          <Link to="/portfolio">
            See the full portfolio <ArrowRight aria-hidden />
          </Link>
        </Button>
      </div>
    </section>
  );
}

function ServicesPreview() {
  return (
    <section className="bg-blush-soft py-16 md:py-24" aria-labelledby="services-title">
      <div className="container-page">
        <SectionHeading eyebrow="What I do" title={<span id="services-title">Services</span>} />
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {services.slice(0, 4).map((service, i) => (
            <Reveal as="li" key={service.slug} delay={i * 100}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Link to="/services" className="font-semibold underline-offset-4 hover:text-rose hover:underline">
            Booking info and FAQs
          </Link>
        </div>
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section className="border-y border-ink/10 py-10" aria-label="Experience">
      <div className="container-page text-center">
        <p className="font-script text-3xl text-rose">Experience with</p>
        <ul className="mt-2 flex flex-col items-center gap-1 font-serif text-xl tracking-wide sm:flex-row sm:flex-wrap sm:justify-center sm:gap-0 md:text-2xl">
          {about.brands.map((brand, i) => (
            <li key={brand} className="flex items-center">
              {i > 0 && <span className="mx-3 hidden text-blush-deep sm:inline" aria-hidden>·</span>}
              {brand}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: site.name,
    description: site.description,
    url: site.url,
    image: absoluteUrl(site.ogImage),
    email: site.email,
    telephone: site.phone,
    founder: {
      "@type": "Person",
      name: site.artist,
      jobTitle: "Makeup Artist",
      image: absoluteUrl(getImage(about.portraitImageId).src),
    },
    address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: site.country },
    areaServed: { "@type": "Country", name: "United Arab Emirates" },
    knowsLanguage: site.languages,
    sameAs: [instagramUrl, site.linkedin],
  };
  return <script type="application/ld+json">{JSON.stringify(data)}</script>;
}

function Home() {
  return (
    <>
      <Seo />
      <LocalBusinessJsonLd />
      <Hero />
      <Intro />
      <FeaturedWork />
      <ServicesPreview />
      <Credentials />
      <Testimonials />
      <BookingCta />
    </>
  );
}

export default Home;
