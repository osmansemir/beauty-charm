import type { ComponentProps } from "react";
import { imageSrcSet, imageUrl, type PortfolioImage } from "@/data/images";
import { cn } from "@/lib/utils";

type PhotoProps = Omit<ComponentProps<"img">, "src" | "alt" | "width" | "height"> & {
  image: PortfolioImage;
  /** Width of the fallback src in px. */
  width?: number;
  /** Override the image's own aspect ratio, e.g. "3/4". */
  ratio?: string;
  /** Use "" for purely decorative images. Defaults to the image's alt text. */
  alt?: string;
};

/** A portfolio image with lazy loading, srcset and a fixed aspect ratio. */
function Photo({ image, width = 800, ratio, alt, sizes, className, style, loading = "lazy", ...props }: PhotoProps) {
  const [rw, rh] = ratio ? ratio.split("/").map(Number) : [image.width, image.height];
  const sized = { ...image, width: rw * 100, height: rh * 100 };
  return (
    <img
      src={imageUrl(sized, width)}
      srcSet={imageSrcSet(sized)}
      sizes={sizes ?? "(min-width: 768px) 33vw, 50vw"}
      alt={alt ?? image.alt}
      width={sized.width}
      height={sized.height}
      loading={loading}
      decoding="async"
      style={{ aspectRatio: `${rw} / ${rh}`, ...style }}
      className={cn("h-auto w-full bg-blush-soft object-cover", className)}
      {...props}
    />
  );
}

export default Photo;
