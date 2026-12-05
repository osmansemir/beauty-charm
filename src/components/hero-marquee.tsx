import { images, imageUrl } from "@/data/images";

const heroImages = images.filter((img) => img.hero);

function HeroMarquee() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
      <div className="flex gap-1">
        {heroImages.map((img) => (
          <div key={img.id} className="w-65 h-80 shrink-0">
            <img
              className="size-full object-cover"
              src={imageUrl(img, 520)}
              alt={img.alt}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default HeroMarquee;
