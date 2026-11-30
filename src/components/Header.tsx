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
          ))}
        </nav>
      </div>
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pink-400 text-xl"
        aria-label="Profile"
      >
        🦊
      </div>
    </header>
  );
}
