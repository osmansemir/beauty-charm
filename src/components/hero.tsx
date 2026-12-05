import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import HeroMarquee from "@/components/hero-marquee";
import { Button } from "@/components/ui/button";
import { site, whatsappUrl } from "@/config/site";

function Hero() {
  return (
    <section className="pt-2 pb-14 md:pb-20">
      <HeroMarquee />
      <div className="container-page mt-10 text-center md:mt-14">
        <p className="font-script text-3xl text-rose md:text-4xl">
          {site.name} by {site.firstName}
        </p>
        <h1 className="mt-1 text-4xl tracking-tight sm:text-5xl md:text-7xl">
          Makeup Artist <span className="text-blush-deep">·</span> {site.city}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-ink-soft md:text-xl">
          Bridal, special-event and editorial makeup with a luxury-beauty finish.{" "}
          {site.serviceArea}.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden /> Book on WhatsApp
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/portfolio">View portfolio</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
