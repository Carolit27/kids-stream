import { shows, type AgeGroup, type Show } from "@/data/shows";

export type { AgeGroup, Show };

// Every page reads shows through this file. When the catalog moves to a
// database or API, only these functions need to change. They are already
// async so the pages calling them won't need to change.

export type AgeGroupInfo = { slug: AgeGroup; label: string; title: string };
export type CategoryInfo = { slug: string; name: string };

export const AGE_GROUPS: AgeGroupInfo[] = [
  { slug: "2-4", label: "Ages 2-4", title: "Little Ones (Ages 2-4)" },
  { slug: "5-7", label: "Ages 5-7", title: "Big Kids (Ages 5-7)" },
  { slug: "8-12", label: "Ages 8-12", title: "Tweens (Ages 8-12)" },
];

export function getAgeGroup(slug: string): AgeGroupInfo | undefined {
  return AGE_GROUPS.find((g) => g.slug === slug);
}

export function categorySlug(category: string): string {
  return category.toLowerCase().replace(/\s+/g, "-");
}

export async function getAllShows(): Promise<Show[]> {
  return shows;
}

export async function getShowById(id: string): Promise<Show | undefined> {
  return shows.find((s) => s.id === id);
}

export async function getFeaturedShow(): Promise<Show> {
  return shows.find((s) => s.id === "rocket-rascals") ?? shows[0];
}

export async function getShowsByAge(age: AgeGroup): Promise<Show[]> {
  return shows.filter((s) => s.ageGroup === age);
}

export async function getCategories(): Promise<CategoryInfo[]> {
  const names = [...new Set(shows.map((s) => s.category))];
  return names.map((name) => ({ slug: categorySlug(name), name }));
}

export async function getCategory(slug: string): Promise<CategoryInfo | undefined> {
  return (await getCategories()).find((c) => c.slug === slug);
}

export async function getShowsByCategory(slug: string): Promise<Show[]> {
  return shows.filter((s) => categorySlug(s.category) === slug);
}

// "More like this": other shows for the same age group.
export async function getRelatedShows(show: Show, limit = 6): Promise<Show[]> {
  return shows
    .filter((s) => s.ageGroup === show.ageGroup && s.id !== show.id)
    .slice(0, limit);
}
