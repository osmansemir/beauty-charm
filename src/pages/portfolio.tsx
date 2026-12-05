import { useSearchParams } from "react-router-dom";
import Gallery from "@/components/gallery";
import SectionHeading from "@/components/section-heading";
import Seo from "@/components/seo";
import BookingCta from "@/components/booking-cta";
import { activeCategories, imagesByCategory, isCategory } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function Portfolio() {
  const [params, setParams] = useSearchParams();
  const raw = params.get("category");
  const active = isCategory(raw) ? raw : undefined;
  const images = imagesByCategory(active);

  const chips = [{ id: undefined, label: "All" }, ...activeCategories];

  return (
    <>
      <Seo
        title="Portfolio"
        description="Bridal, glam, editorial, event and natural makeup by Meryem Osman, makeup artist in Dubai."
      />
      <section className="container-page py-12 md:py-16">
        <SectionHeading as="h1" eyebrow="My work" title="Portfolio" />

        <div role="group" aria-label="Filter by category" className="mb-8 flex flex-wrap justify-center gap-2">
          {chips.map((chip) => {
            const selected = chip.id === active;
            return (
              <button
                key={chip.label}
                type="button"
                aria-pressed={selected}
                onClick={() => setParams(chip.id ? { category: chip.id } : {}, { replace: true })}
                className={cn(
                  "h-10 rounded-full border px-5 text-sm font-semibold transition-colors",
                  selected ? "border-rose bg-rose text-white" : "border-ink/20 hover:border-ink/40 hover:bg-blush-soft",
                )}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {images.length} photos
        </p>
        {images.length > 0 ? (
          <Gallery key={active ?? "all"} images={images} />
        ) : (
          <p className="py-16 text-center text-lg text-ink-soft">New photos coming soon.</p>
        )}
      </section>
      <BookingCta />
    </>
  );
}

export default Portfolio;
