import fragrancesData from "@/data/fragrances.json";

export type Fragrance = {
  id: number;
  slug: string;
  name: string;
  brand: string;
  imageUrl: string;
  launchYear: number;
  ratingValue: number;
  ratingCount: number;
  notes: string[];
  description: string;
  url: string;
};

export const fragrances = fragrancesData as Fragrance[];

export function getFeaturedFragrances(limit = 4) {
  return fragrances.slice(0, limit);
}

export function getFragranceBySlug(slug: string) {
  return fragrances.find((fragrance) => fragrance.slug === slug);
}

export function getRelatedFragrances(brand: string, slug: string, limit = 3) {
  return fragrances
    .filter((fragrance) => fragrance.brand === brand && fragrance.slug !== slug)
    .slice(0, limit);
}

export function getBrands() {
  const counts = new Map<string, number>();

  for (const fragrance of fragrances) {
    counts.set(fragrance.brand, (counts.get(fragrance.brand) ?? 0) + 1);
  }

  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function buildFragranceMoodline(fragrance: Fragrance) {
  const [first, second, third] = fragrance.notes;
  const opening = first ?? "woods";
  const heart = second ?? "resin";
  const base = third ?? "amber";

  return `${capitalize(opening)}, ${heart}, and ${base} folded into a slow ${pickDryDown(fragrance.description)}.`;
}

function pickDryDown(description: string) {
  const lower = description.toLowerCase();

  if (lower.includes("smoke")) return "smoky dry-down";
  if (lower.includes("amber")) return "ambered dry-down";
  if (lower.includes("velvet")) return "velvet dry-down";
  if (lower.includes("skin")) return "skin-close dry-down";

  return "resinous dry-down";
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function formatRatingCount(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}
