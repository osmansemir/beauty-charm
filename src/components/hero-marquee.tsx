import { AutoScroller } from "@/components/ui/auto-scroller";
import Photo from "@/components/ui/photo";
import { images } from "@/data/images";

const heroImages = images.filter((img) => img.hero);

/** Photo strip at the top of the home page: scrolls by itself and can be swiped. */
function HeroMarquee() {
  return (
    <AutoScroller label="Recent work" speed={35}>
      {heroImages.map((img, i) => (
        <div key={img.id} className="w-40 shrink-0 snap-start sm:w-56 md:w-72">
          <Photo
            image={img}
            ratio="4/5"
            width={600}
            sizes="(min-width: 768px) 288px, (min-width: 640px) 224px, 160px"
            alt=""
            draggable={false}
            loading={i < 4 ? "eager" : "lazy"}
            fetchPriority={i < 2 ? "high" : "low"}
          />
        </div>
      ))}
    </AutoScroller>
  );
}

export default HeroMarquee;
