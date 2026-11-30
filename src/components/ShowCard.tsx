import type { Show } from "@/data/shows";

export default function ShowCard({ show }: { show: Show }) {
  return (
    <button className="group w-48 shrink-0 text-left sm:w-56" aria-label={`Watch ${show.title}`}>
      <div
        className={`flex aspect-video items-center justify-center rounded-2xl bg-gradient-to-br ${show.gradient} text-6xl transition-transform duration-200 group-hover:scale-105 group-hover:ring-4 group-hover:ring-yellow-300`}
      >
        {show.emoji}
      </div>
      <h3 className="mt-2 font-bold">{show.title}</h3>
      <p className="text-xs text-white/60">
        {show.category} · {show.episodes} episodes
      </p>
    </button>
  );
}
