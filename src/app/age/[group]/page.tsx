import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ShowGrid from "@/components/ShowGrid";
import { AGE_GROUPS, getAgeGroup, getShowsByAge } from "@/lib/catalog";

type Props = { params: Promise<{ group: string }> };

export function generateStaticParams() {
  return AGE_GROUPS.map((g) => ({ group: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { group } = await params;
  const info = getAgeGroup(group);
  return { title: info ? `${info.title} · KidsStream` : "Not found · KidsStream" };
}

export default async function AgeGroupPage({ params }: Props) {
  const { group } = await params;
  const info = getAgeGroup(group);
  if (!info) notFound();

  const shows = await getShowsByAge(info.slug);

  return (
    <main className="pb-16">
      <h1 className="px-6 pb-6 pt-8 text-3xl font-extrabold">{info.title}</h1>
      <ShowGrid shows={shows} />
    </main>
  );
}
