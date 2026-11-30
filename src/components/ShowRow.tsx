import type { Show } from "@/data/shows";
import ShowCard from "./ShowCard";

export default function ShowRow({ title, shows }: { title: string; shows: Show[] }) {
  if (shows.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="mb-3 px-6 text-xl font-extrabold">{title}</h2>
      <div className="flex gap-4 overflow-x-auto px-6 pb-4 pt-2">
        {shows.map((show) => (
          <ShowCard key={show.id} show={show} />
        ))}
      </div>
    </section>
  );
}
