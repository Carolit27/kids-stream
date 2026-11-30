import type { Show } from "@/data/shows";

export default function Hero({ show }: { show: Show }) {
  return (
    <section
      className={`relative mx-6 mt-4 overflow-hidden rounded-3xl bg-gradient-to-br ${show.gradient} p-10 sm:p-16`}
    >
      <div className="relative z-10 max-w-xl">
        <p className="mb-2 text-sm font-bold uppercase tracking-widest text-white/80">
          Featured · Ages {show.ageGroup}
        </p>
        <h1 className="mb-4 text-4xl font-extrabold sm:text-6xl">{show.title}</h1>
        <p className="mb-6 text-lg text-white/90">{show.description}</p>
        <div className="flex gap-3">
          <button className="rounded-full bg-white px-6 py-3 font-bold text-indigo-900 hover:bg-yellow-200">
            ▶ Play
          </button>
          <button className="rounded-full bg-white/20 px-6 py-3 font-bold hover:bg-white/30">
            + My List
          </button>
        </div>
      </div>
      <span
        className="pointer-events-none absolute -right-6 -bottom-10 text-[12rem] opacity-80 sm:text-[16rem]"
        aria-hidden="true"
      >
        {show.emoji}
      </span>
    </section>
  );
}
