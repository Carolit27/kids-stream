import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-col items-center px-6 py-24 text-center">
      <p className="mb-4 text-7xl" aria-hidden="true">🔭</p>
      <h1 className="mb-2 text-3xl font-extrabold">Oops! We couldn&apos;t find that.</h1>
      <p className="mb-8 text-white/70">Let&apos;s go back and pick another show.</p>
      <Link href="/" className="rounded-full bg-white px-6 py-3 font-bold text-indigo-900 hover:bg-yellow-200">
        Back to all shows
      </Link>
    </main>
  );
}
