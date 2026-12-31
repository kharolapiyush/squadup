import Link from "next/link";

// Sports shown as chips under the buttons
const sports = [
  { name: "Football", emoji: "⚽" },
  { name: "Cricket", emoji: "🏏" },
  { name: "Badminton", emoji: "🏸" },
  { name: "Basketball", emoji: "🏀" },
  { name: "Volleyball", emoji: "🏐" },
  { name: "Tennis", emoji: "🎾" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 text-white sm:px-12 sm:py-16">
      {/* Decorative football-field markings (purely visual, so aria-hidden) */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* centre line */}
        <div className="absolute inset-y-0 left-3/4 w-px bg-white/20" />
        {/* centre circle */}
        <div className="absolute left-3/4 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/20 sm:h-56 sm:w-56" />
        {/* inner pitch outline */}
        <div className="absolute inset-4 rounded-2xl border border-white/10" />
      </div>

      {/* relative + z-10 keeps the text above the decorations */}
      <div className="relative z-10 max-w-2xl">
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          Find your squad. <span className="text-mint">Fill your slots.</span>{" "}
          Get in the <span className="text-mint">game.</span>
        </h1>
        <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
          Short two players for Saturday&apos;s turf? SquadUp helps you find
          nearby games and teammates.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/find-games"
            className="rounded-xl bg-mint px-6 py-3 text-center font-semibold text-forest transition hover:brightness-95"
          >
            Find a game near me
          </Link>
          <Link
            href="/ai-match"
            className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-center font-semibold transition hover:bg-white/20"
          >
            ✨ Get AI matches
          </Link>
        </div>

        {/* Sports category chips (wrap onto several lines on mobile) */}
        <ul className="mt-8 flex flex-wrap gap-2">
          {sports.map((s) => (
            <li
              key={s.name}
              className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium"
            >
              <span aria-hidden>{s.emoji}</span> {s.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
