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
  );
}
