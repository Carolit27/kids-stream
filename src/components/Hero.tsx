import type { ReactNode } from "react";
import type { Show } from "@/lib/catalog";

type Props = {
  show: Show;
  /** Small line above the title, e.g. "Featured · Ages 5-7". */
  eyebrow: ReactNode;
  /** Buttons under the description. */
  actions: ReactNode;
};

// Big banner for a show. Used for the featured show on the home page and at
// the top of each show's detail page.
export default function Hero({ show, eyebrow, actions }: Props) {
  return (
    <section
      className={`relative mx-6 mt-4 overflow-hidden rounded-3xl bg-gradient-to-br ${show.gradient} p-10 sm:p-16`}
    >
      <div className="relative z-10 max-w-xl">
        <p className="mb-2 text-sm font-bold uppercase tracking-widest text-white/80">{eyebrow}</p>
        <h1 className="mb-4 text-4xl font-extrabold sm:text-6xl">{show.title}</h1>
        <p className="mb-6 text-lg text-white/90">{show.description}</p>
        <div className="flex flex-wrap gap-3">{actions}</div>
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
