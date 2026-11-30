"use client";

import { useMyList } from "@/lib/my-list";

export default function MyListButton({ showId }: { showId: string }) {
  const { has, toggle, ready } = useMyList();
  const saved = has(showId);

  return (
    <button
      type="button"
      onClick={() => toggle(showId)}
      disabled={!ready}
      aria-pressed={saved}
      className="rounded-full bg-white/20 px-6 py-3 font-bold hover:bg-white/30 disabled:opacity-60"
    >
      {saved ? "✓ In My List" : "+ My List"}
    </button>
  );
}
