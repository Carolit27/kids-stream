import Link from "next/link";
import Hero from "@/components/Hero";
import MyListButton from "@/components/MyListButton";
import ShowRow from "@/components/ShowRow";
import { AGE_GROUPS, getFeaturedShow, getShowsByAge, getShowsByCategory } from "@/lib/catalog";

export default async function Home() {
  const [featured, ageRows, learning, adventure] = await Promise.all([
    getFeaturedShow(),
    Promise.all(AGE_GROUPS.map(async (g) => ({ ...g, shows: await getShowsByAge(g.slug) }))),
    getShowsByCategory("learning"),
    getShowsByCategory("adventure"),
  ]);

  return (
    <main className="pb-16">
      <Hero
        show={featured}
        eyebrow={`Featured · Ages ${featured.ageGroup}`}
        actions={
          <>
            <Link
              href={`/show/${featured.id}`}
              className="rounded-full bg-white px-6 py-3 font-bold text-indigo-900 hover:bg-yellow-200"
            >
              ▶ Watch now
            </Link>
            <MyListButton showId={featured.id} />
          </>
        }
      />
      {ageRows.map((row) => (
        <ShowRow key={row.slug} title={row.title} shows={row.shows} href={`/age/${row.slug}`} />
      ))}
      <ShowRow title="Learn Something New" shows={learning} href="/category/learning" />
      <ShowRow title="Big Adventures" shows={adventure} href="/category/adventure" />
    </main>
  );
}
