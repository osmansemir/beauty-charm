import { Marquee } from "@/components/ui/marquee";
import Photo from "@/components/ui/photo";
import { images } from "@/data/images";

const heroImages = images.filter((img) => img.hero);

/** Decorative, continuously scrolling photo strip (pauses on hover). */
function HeroMarquee() {
  return (
    <div aria-hidden className="relative w-full overflow-hidden">
      <Marquee pauseOnHover repeat={4} className="p-0 [--duration:70s] [--gap:0.375rem]">
        {heroImages.map((img, i) => (
          <div key={img.id} className="w-52 shrink-0 sm:w-64 md:w-72">
            <Photo
              image={img}
              ratio="4/5"
              width={600}
              sizes="(min-width: 768px) 288px, (min-width: 640px) 256px, 208px"
              alt=""
              loading={i < 4 ? "eager" : "lazy"}
              fetchPriority={i < 2 ? "high" : "low"}
            />
          </div>
        ))}
      </Marquee>
    </div>
  );
}

export default HeroMarquee;
