import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ShowGrid from "@/components/ShowGrid";
import { getCategories, getCategory, getShowsByCategory } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategory(slug);
  return { title: category ? `${category.name} · KidsStream` : "Not found · KidsStream" };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();

  const shows = await getShowsByCategory(slug);

  return (
    <main className="pb-16">
      <h1 className="px-6 pb-6 pt-8 text-3xl font-extrabold">{category.name}</h1>
      <ShowGrid shows={shows} />
    </main>
  );
}
