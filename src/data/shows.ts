export type AgeGroup = "2-4" | "5-7" | "8-12";

export type Show = {
  id: string;
  title: string;
  description: string;
  ageGroup: AgeGroup;
  category: string;
  emoji: string;
  gradient: string;
  episodes: number;
};

<<<<<<< HEAD
// Placeholder catalog. Pages read it through src/lib/catalog.ts, so it can be
// replaced with a database or API later without touching the pages.
=======
// Placeholder catalog. Replace with real data from an API or database later.
>>>>>>> f641048c02438f59017f875af74acca55158ab97
export const shows: Show[] = [
  { id: "starlight-sprouts", title: "Starlight Sprouts", description: "Tiny seedlings learn to grow under a magical night sky.", ageGroup: "2-4", category: "Learning", emoji: "🌱", gradient: "from-emerald-400 to-teal-600", episodes: 20 },
  { id: "bubble-bay", title: "Bubble Bay", description: "An octopus and her friends explore the colorful reef.", ageGroup: "2-4", category: "Adventure", emoji: "🐙", gradient: "from-sky-400 to-blue-600", episodes: 26 },
  { id: "count-with-cubby", title: "Count with Cubby", description: "A bear cub turns everyday moments into number games.", ageGroup: "2-4", category: "Learning", emoji: "🐻", gradient: "from-amber-300 to-orange-500", episodes: 30 },
  { id: "rocket-rascals", title: "Rocket Rascals", description: "Three young astronauts zoom between friendly planets.", ageGroup: "5-7", category: "Adventure", emoji: "🚀", gradient: "from-indigo-400 to-purple-700", episodes: 24 },
  { id: "dino-detectives", title: "Dino Detectives", description: "Dinosaur pals solve mysteries in Fossil Town.", ageGroup: "5-7", category: "Mystery", emoji: "🦕", gradient: "from-lime-400 to-green-700", episodes: 18 },
  { id: "giggle-garage", title: "Giggle Garage", description: "Silly cars, big laughs, and lessons about teamwork.", ageGroup: "5-7", category: "Comedy", emoji: "🚗", gradient: "from-red-400 to-rose-600", episodes: 22 },
  { id: "paint-pals", title: "Paint Pals", description: "Create along with art projects you can make at home.", ageGroup: "5-7", category: "Learning", emoji: "🎨", gradient: "from-pink-400 to-fuchsia-600", episodes: 15 },
  { id: "pixel-quest", title: "Pixel Quest", description: "Two siblings get pulled into a video game world.", ageGroup: "8-12", category: "Adventure", emoji: "🎮", gradient: "from-cyan-400 to-blue-700", episodes: 12 },
  { id: "science-squad", title: "Science Squad", description: "Kid inventors tackle real experiments with surprising results.", ageGroup: "8-12", category: "Learning", emoji: "🔬", gradient: "from-violet-400 to-indigo-700", episodes: 16 },
  { id: "dragon-academy", title: "Dragon Academy", description: "A new student learns to ride her very first dragon.", ageGroup: "8-12", category: "Fantasy", emoji: "🐉", gradient: "from-orange-400 to-red-700", episodes: 20 },
  { id: "the-treehouse-club", title: "The Treehouse Club", description: "Neighborhood friends and their big backyard plans.", ageGroup: "8-12", category: "Comedy", emoji: "🌳", gradient: "from-yellow-400 to-lime-600", episodes: 14 },
];
<<<<<<< HEAD
=======

export const featured = shows.find((s) => s.id === "rocket-rascals")!;
>>>>>>> f641048c02438f59017f875af74acca55158ab97
