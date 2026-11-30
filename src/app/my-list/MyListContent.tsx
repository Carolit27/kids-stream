"use client";

import Link from "next/link";
import ShowGrid from "@/components/ShowGrid";
import type { Show } from "@/lib/catalog";
import { useMyList } from "@/lib/my-list";

export default function MyListContent({ allShows }: { allShows: Show[] }) {
  const { ids, ready } = useMyList();

  if (!ready) {
    return <p className="px-6 text-white/60">Loading your list…</p>;
  }

  // Keep the order shows were added in, and skip any that left the catalog.
  const saved = ids
    .map((id) => allShows.find((s) => s.id === id))
    .filter((s): s is Show => s !== undefined);

  if (saved.length === 0) {
    return (
      <div className="mx-6 rounded-3xl border-2 border-dashed border-white/20 p-10 text-center">
        <p className="mb-2 text-5xl" aria-hidden="true">⭐</p>
        <p className="mb-6 text-lg font-bold">Your list is empty</p>
        <Link href="/" className="rounded-full bg-white px-6 py-3 font-bold text-indigo-900 hover:bg-yellow-200">
          Find shows to add
        </Link>
      </div>
    );
  }

  return <ShowGrid shows={saved} />;
}
