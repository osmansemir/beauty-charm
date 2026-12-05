import { useState } from "react";
import Lightbox from "@/components/lightbox";
import Photo from "@/components/ui/photo";
import type { PortfolioImage } from "@/data/images";
import { cn } from "@/lib/utils";

type GalleryProps = {
  images: PortfolioImage[];
  className?: string;
  /** Crop every photo to the same ratio, e.g. "4/5". */
  ratio?: string;
  sizes?: string;
};

/** Masonry grid (2 / 3 / 4 columns) that opens a lightbox on click. */
function Gallery({ images, className, ratio, sizes }: GalleryProps) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <ul className={cn("columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4", className)}>
        {images.map((img, i) => (
          <li key={img.id} className="mb-3 break-inside-avoid md:mb-4">
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group block w-full cursor-zoom-in overflow-hidden"
              aria-label={`View larger: ${img.alt}`}
            >
              <Photo
                image={img}
                width={600}
                ratio={ratio}
                sizes={sizes ?? "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"}
                alt=""
                className="transition-transform duration-700 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox images={images} index={index} onChange={setIndex} />
    </>
  );
}

export default Gallery;
