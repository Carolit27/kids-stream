import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import MyListButton from "@/components/MyListButton";
import ShowRow from "@/components/ShowRow";
import { categorySlug, getAllShows, getRelatedShows, getShowById } from "@/lib/catalog";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  const shows = await getAllShows();
  return shows.map((show) => ({ id: show.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const show = await getShowById(id);
  return {
    title: show ? `${show.title} · KidsStream` : "Show not found · KidsStream",
    description: show?.description,
  };
}

export default async function ShowPage({ params }: Props) {
  const { id } = await params;
  const show = await getShowById(id);
  if (!show) notFound();

  const related = await getRelatedShows(show);

  return (
    <main className="pb-16">
      <Hero
        show={show}
        eyebrow={
          <>
            <Link href={`/age/${show.ageGroup}`} className="hover:text-white hover:underline">
              Ages {show.ageGroup}
            </Link>
            {" · "}
            <Link href={`/category/${categorySlug(show.category)}`} className="hover:text-white hover:underline">
              {show.category}
            </Link>
            {` · ${show.episodes} episodes`}
          </>
        }
        actions={
          <>
            {/* No video playback yet. Becomes a real player once videos are on S3/CloudFront. */}
            <button
              type="button"
              disabled
              className="cursor-not-allowed rounded-full bg-white/70 px-6 py-3 font-bold text-indigo-900"
            >
              ▶ Play (coming soon)
            </button>
            <MyListButton showId={show.id} />
          </>
        }
      />
      <ShowRow title="More like this" shows={related} href={`/age/${show.ageGroup}`} />
    </main>
  );
}
