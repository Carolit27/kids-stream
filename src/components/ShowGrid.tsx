import type { Show } from "@/lib/catalog";
import ShowCard from "./ShowCard";

export default function ShowGrid({ shows }: { shows: Show[] }) {
  return (
    <div className="grid grid-cols-2 gap-6 px-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {shows.map((show) => (
        <ShowCard key={show.id} show={show} />
      ))}
    </div>
  );
}
