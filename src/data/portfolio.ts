import { images, portfolioImages, type PortfolioImage } from "./images";

export const categories = [
  { id: "bridal", label: "Bridal" },
  { id: "glam", label: "Glam" },
  { id: "editorial", label: "Editorial" },
  { id: "events", label: "Events" },
  { id: "natural", label: "Natural" },
] as const;

export type Category = (typeof categories)[number]["id"];

export function isCategory(value: string | null): value is Category {
  return categories.some((c) => c.id === value);
}

export function categoryLabel(id: Category) {
  return categories.find((c) => c.id === id)?.label ?? id;
}

export function imagesByCategory(category?: Category): PortfolioImage[] {
  return category
    ? portfolioImages.filter((img) => img.category === category)
    : portfolioImages;
}

/** Categories that have at least one photo (empty ones are hidden). */
export const activeCategories = categories.filter((c) =>
  portfolioImages.some((img) => img.category === c.id),
);

export const featuredImages = portfolioImages.filter((img) => img.featured);

export function getImage(id: string): PortfolioImage {
  const image = images.find((img) => img.id === id);
  if (!image) throw new Error(`Unknown image id: ${id}`);
  return image;
}
