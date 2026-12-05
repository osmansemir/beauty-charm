import { ArrowRight, Award, Camera, Languages, Sparkles } from "lucide-react";
import BookingCta from "@/components/booking-cta";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import Seo from "@/components/seo";
import Photo from "@/components/ui/photo";
import { site } from "@/config/site";
import { about } from "@/data/about";
import { getImage } from "@/data/portfolio";

function About() {
  return (
    <>
      <Seo
        title="About Meryem"
        description="Meryem Osman is a Dubai makeup artist with 10+ years in luxury beauty, including 8 years at Charlotte Tilbury's Dubai Mall flagship."
      />
      <section className="container-page py-12 md:py-16">
        <div className="grid items-center gap-10 md:grid-cols-[2fr_3fr] md:gap-16">
          <div className="mx-auto w-full max-w-sm border-[14px] border-white bg-white shadow-sm">
            <Photo
              image={getImage(about.portraitImageId)}
              ratio="4/5"
              width={800}
              sizes="(min-width: 768px) 40vw, 100vw"
              loading="eager"
            />
          </div>
          <div>
            <p className="font-script text-3xl text-rose md:text-4xl">
              {site.tagline}
            </p>
            <h1 className="text-4xl md:text-6xl">{about.headline}</h1>
            <div className="mt-6 space-y-4 text-lg leading-relaxed">
              {about.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-blush-soft px-4 py-2 text-sm font-semibold">
              <Languages className="size-4" aria-hidden /> I speak {about.languages.join(" and ")}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-blush-soft py-16 md:py-20">
        <div className="container-page grid gap-10 md:grid-cols-2">
          <Reveal>
            <h2 className="flex items-center gap-3 text-3xl">
              <Award className="size-7 text-rose" aria-hidden /> Experience
            </h2>
            <ul className="mt-6 space-y-3">
              {about.credentials.map((c) => (
                <li key={c} className="border-l-2 border-blush-deep pl-4">
                  {c}
                </li>
              ))}
            </ul>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 font-semibold text-rose-dark underline-offset-4 hover:underline"
            >
              See my full experience on LinkedIn <ArrowRight className="size-4" aria-hidden />
            </a>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="flex items-center gap-3 text-3xl">
              <Camera className="size-7 text-rose" aria-hidden /> Campaigns
            </h2>
            <ul className="mt-6 space-y-3">
              {about.campaigns.map((c) => (
                <li key={c} className="border-l-2 border-blush-deep pl-4">
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="container-page py-16 md:py-20" aria-labelledby="why-title">
        <SectionHeading eyebrow="The details" title={<span id="why-title">Why book with me</span>} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {about.whyBookWithMe.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 100} className="bg-white p-6 ring-1 ring-ink/5">
              <Sparkles className="mb-3 size-6 text-rose" aria-hidden />
              <h3 className="text-xl">{item.title}</h3>
              <p className="mt-2 text-ink-soft">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <BookingCta />
    </>
  );
}

export default About;
