<<<<<<< HEAD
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
=======
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ShowRow from "@/components/ShowRow";
import { featured, shows, type AgeGroup } from "@/data/shows";

export default function Home() {
  const byAge = (age: AgeGroup) => shows.filter((s) => s.ageGroup === age);
  const byCategory = (cat: string) => shows.filter((s) => s.category === cat);

  return (
    <>
      <Header />
      <main className="pb-16">
        <Hero show={featured} />
        <ShowRow title="Little Ones (Ages 2-4)" shows={byAge("2-4")} />
        <ShowRow title="Big Kids (Ages 5-7)" shows={byAge("5-7")} />
        <ShowRow title="Tweens (Ages 8-12)" shows={byAge("8-12")} />
        <ShowRow title="Learn Something New" shows={byCategory("Learning")} />
        <ShowRow title="Big Adventures" shows={byCategory("Adventure")} />
      </main>
    </>
>>>>>>> f641048c02438f59017f875af74acca55158ab97
  );
}
