import type { Metadata } from "next";
import MyListContent from "./MyListContent";
import { getAllShows } from "@/lib/catalog";

export const metadata: Metadata = { title: "My List · KidsStream" };

export default async function MyListPage() {
  // The list itself lives in the browser (localStorage), so the server sends
  // the catalog and the client picks out the saved shows.
  const shows = await getAllShows();

  return (
    <main className="pb-16">
      <h1 className="px-6 pb-6 pt-8 text-3xl font-extrabold">My List</h1>
      <MyListContent allShows={shows} />
    </main>
  );
}
