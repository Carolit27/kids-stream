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
          ))}
        </nav>
      </div>
      <div
        className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-400 text-xl"
        aria-label="Profile"
      >
        🦊
      </div>
    </header>
  );
}
