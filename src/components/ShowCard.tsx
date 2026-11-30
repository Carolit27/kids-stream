import Link from "next/link";
import type { Show } from "@/lib/catalog";

export default function ShowCard({ show }: { show: Show }) {
  return (
    <Link href={`/show/${show.id}`} className="group block rounded-2xl text-left outline-none">
      <div
        className={`flex aspect-video items-center justify-center rounded-2xl bg-gradient-to-br ${show.gradient} text-6xl transition-transform duration-200 group-hover:scale-105 group-hover:ring-4 group-hover:ring-yellow-300 group-focus-visible:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-yellow-300`}
        aria-hidden="true"
      >
        {show.emoji}
      </div>
      <h3 className="mt-2 font-bold">{show.title}</h3>
      <p className="text-xs text-white/60">
        {show.category} · {show.episodes} episodes
      </p>
    </Link>
  );
}
