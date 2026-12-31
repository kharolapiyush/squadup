import Link from "next/link";

// The shape of the data one card needs. Later this will come from the backend.
export type Game = {
  id: number;
  sport: string;
  emoji: string; // simple placeholder instead of an image
  title: string;
  venue: string;
  dateTime: string;
  skill: "Beginner" | "Intermediate" | "Advanced" | "All levels";
  spotsTotal: number;
  spotsTaken: number;
  pricePerPerson: number; // in rupees
};

export default function GameCard({ game }: { game: Game }) {
  const spotsLeft = game.spotsTotal - game.spotsTaken;
  // Progress bar width as a percentage of filled spots
  const filledPercent = (game.spotsTaken / game.spotsTotal) * 100;

  return (
    <article className="flex flex-col rounded-2xl border border-line bg-card p-5 shadow-sm transition hover:shadow-md">
      {/* Top row: sport + spots badge */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-chip text-2xl"
          >
            {game.emoji}
          </span>
          <span className="text-sm font-semibold text-muted">{game.sport}</span>
        </div>
        <span className="rounded-full bg-chip px-3 py-1 text-xs font-semibold text-chip-ink">
          {spotsLeft} open
        </span>
      </div>

      <h3 className="mt-4 text-lg font-bold leading-snug">{game.title}</h3>
      <p className="text-sm text-muted">{game.venue}</p>

      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full border border-line px-3 py-1">
          🕖 {game.dateTime}
        </span>
        <span className="rounded-full bg-chip px-3 py-1 font-medium text-chip-ink">
          {game.skill}
        </span>
      </div>

      {/* Spots progress + price (mt-auto pushes this block + button to the bottom) */}
      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between text-xs text-muted">
          <span>
            {game.spotsTaken}/{game.spotsTotal} players
          </span>
          <span>
            <strong className="text-sm text-ink">₹{game.pricePerPerson}</strong> / person
          </span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-primary" style={{ width: `${filledPercent}%` }} />
        </div>

        <Link
          href="/find-games"
          className="mt-4 block rounded-xl bg-primary py-2.5 text-center text-sm font-semibold text-white transition hover:brightness-110"
        >
          View game
        </Link>
      </div>
    </article>
  );
}
