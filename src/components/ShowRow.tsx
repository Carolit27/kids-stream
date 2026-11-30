"use client";

import Link from "next/link";
import { useRef } from "react";
import type { Show } from "@/lib/catalog";
import ShowCard from "./ShowCard";

type Props = {
  title: string;
  shows: Show[];
  /** Optional "See all" page for this row. */
  href?: string;
};

export default function ShowRow({ title, shows, href }: Props) {
  const scroller = useRef<HTMLDivElement>(null);

  if (shows.length === 0) return null;

  // Scroll by most of a screen so kids can page through a row with one tap.
  const scroll = (direction: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const arrowClass =
    "absolute top-[40%] z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl font-extrabold text-indigo-900 shadow-lg transition-transform hover:scale-110 hover:bg-yellow-200 sm:flex";

  return (
    <section className="mt-10">
      <div className="mb-3 flex items-baseline gap-4 px-6">
        <h2 className="text-xl font-extrabold">{title}</h2>
        {href && (
          <Link href={href} className="text-sm font-semibold text-yellow-300 hover:underline">
            See all →
          </Link>
        )}
      </div>
      <div className="relative">
        <button type="button" onClick={() => scroll(-1)} className={`${arrowClass} left-2`} aria-label={`Scroll ${title} left`}>
          ‹
        </button>
        <div
          ref={scroller}
          className="flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-4 pt-2 [scrollbar-width:none]"
        >
          {shows.map((show) => (
            <div key={show.id} className="w-48 shrink-0 snap-start sm:w-56">
              <ShowCard show={show} />
            </div>
          ))}
        </div>
        <button type="button" onClick={() => scroll(1)} className={`${arrowClass} right-2`} aria-label={`Scroll ${title} right`}>
          ›
        </button>
      </div>
    </section>
  );
}
