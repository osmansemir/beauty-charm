import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { imageSrcSet, imageUrl, type PortfolioImage } from "@/data/images";
import { categoryLabel } from "@/data/portfolio";

type LightboxProps = {
  images: PortfolioImage[];
  /** Index of the open image, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
};

/** Full-screen image viewer: ←/→ and swipe to navigate, Esc to close. */
function Lightbox({ images, index, onChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const open = index !== null && images[index] !== undefined;
  const count = images.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  if (!open) return <dialog ref={dialogRef} aria-label="Image viewer" />;

  const image = images[index];
  const go = (delta: number) => onChange((index + delta + count) % count);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Image viewer"
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-white backdrop:bg-ink/80"
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onClick={(e) => {
        // Click on the dark backdrop area (not the image or buttons) closes.
        if (e.target === e.currentTarget || (e.target as HTMLElement).dataset.backdrop) onChange(null);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div data-backdrop="true" className="flex h-full flex-col items-center justify-center px-4 py-16 md:px-20">
        <img
          key={image.id}
          src={imageUrl(image, 1600)}
          srcSet={imageSrcSet(image, [800, 1200, 1600, 2000])}
          sizes="90vw"
          alt={image.alt}
          className="max-h-full max-w-full animate-in object-contain fade-in duration-300"
        />
        <p className="mt-4 text-center text-sm text-white/80" aria-live="polite">
          {image.alt} <span className="text-white/50">· {categoryLabel(image.category)} · {index + 1} / {count}</span>
        </p>
      </div>

      <button
        type="button"
        onClick={() => onChange(null)}
        aria-label="Close"
        autoFocus
        className="absolute top-3 right-3 inline-flex size-12 items-center justify-center rounded-full hover:bg-white/10"
      >
        <X className="size-7" />
      </button>
      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous image"
            className="absolute top-1/2 left-2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 hover:bg-white/15 md:left-5"
          >
            <ChevronLeft className="size-7" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next image"
            className="absolute top-1/2 right-2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 hover:bg-white/15 md:right-5"
          >
            <ChevronRight className="size-7" />
          </button>
        </>
      )}
    </dialog>
  );
}

export default Lightbox;
