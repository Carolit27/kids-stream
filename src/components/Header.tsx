<<<<<<< HEAD
import Link from "next/link";
import { AGE_GROUPS } from "@/lib/catalog";

const navLinks = [
  { href: "/", label: "All" },
  ...AGE_GROUPS.map((g) => ({ href: `/age/${g.slug}`, label: g.label })),
  { href: "/my-list", label: "My List" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-4 bg-indigo-950/90 px-6 py-4 backdrop-blur">
      <div className="flex min-w-0 items-center gap-8">
        <Link href="/" className="shrink-0 text-2xl font-extrabold tracking-tight text-yellow-300">
          Kids<span className="text-pink-400">Stream</span>
        </Link>
        <nav className="flex gap-2 overflow-x-auto text-sm font-semibold [scrollbar-width:none]">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="shrink-0 rounded-full px-3 py-1 hover:bg-white/10">
              {link.label}
            </Link>
=======
const ageGroups = ["All", "Ages 2-4", "Ages 5-7", "Ages 8-12"];

export default function Header() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between bg-indigo-950/90 px-6 py-4 backdrop-blur">
      <div className="flex items-center gap-8">
        <span className="text-2xl font-extrabold tracking-tight text-yellow-300">
          Kids<span className="text-pink-400">Stream</span>
        </span>
        <nav className="hidden gap-4 text-sm font-semibold sm:flex">
          {ageGroups.map((g) => (
            <a key={g} href="#" className="rounded-full px-3 py-1 hover:bg-white/10">
              {g}
            </a>
>>>>>>> f641048c02438f59017f875af74acca55158ab97
          ))}
        </nav>
      </div>
      <div
<<<<<<< HEAD
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pink-400 text-xl"
=======
        className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-400 text-xl"
>>>>>>> f641048c02438f59017f875af74acca55158ab97
        aria-label="Profile"
      >
        🦊
      </div>
    </header>
  );
}
