import Link from "next/link";
import Hero from "@/components/Hero";
import GameCard, { type Game } from "@/components/GameCard";

// Static sample data (no backend yet). All venues and people are fictional.
const sampleGames: Game[] = [
  { id: 1, sport: "Football", emoji: "⚽", title: "Evening 5-a-side — need 3 more", venue: "Kickoff Arena · Bell Road", dateTime: "Wed, 7:00 pm", skill: "Intermediate", spotsTotal: 10, spotsTaken: 4, pricePerPerson: 120 },
  { id: 2, sport: "Badminton", emoji: "🏸", title: "Badminton doubles night", venue: "Smash Court · ISBT", dateTime: "Wed, 8:00 pm", skill: "Intermediate", spotsTotal: 4, spotsTaken: 2, pricePerPerson: 125 },
  { id: 3, sport: "Tennis", emoji: "🎾", title: "Tennis singles practice", venue: "Shuttle Club · Race Course", dateTime: "Thu, 7:00 am", skill: "Beginner", spotsTotal: 2, spotsTaken: 1, pricePerPerson: 325 },
  { id: 4, sport: "Cricket", emoji: "🏏", title: "Box cricket — 6 overs a side", venue: "Doon Box Cricket · Rajpur Road", dateTime: "Thu, 10:00 am", skill: "All levels", spotsTotal: 12, spotsTaken: 3, pricePerPerson: 234 },
  { id: 5, sport: "Basketball", emoji: "🏀", title: "3v3 hoops pickup", venue: "Valley Hoops · Dalanwala", dateTime: "Sat, 5:30 pm", skill: "All levels", spotsTotal: 6, spotsTaken: 2, pricePerPerson: 117 },
  { id: 6, sport: "Volleyball", emoji: "🏐", title: "Sunday beach-style volleyball", venue: "Sand Court · Sahastradhara", dateTime: "Sun, 4:00 pm", skill: "Beginner", spotsTotal: 8, spotsTaken: 5, pricePerPerson: 90 },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <Hero />

      <section className="mt-12">
        <div className="mb-5 flex items-end justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Games filling up now</h2>
          <Link href="/find-games" className="text-sm font-semibold text-primary hover:underline">
            See all →
          </Link>
        </div>

        {/* 1 column on mobile, 2 on tablets, 3 on desktop */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sampleGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>
    </div>
  );
}
