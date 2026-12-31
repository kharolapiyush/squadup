import Link from "next/link";

// Minimal footer shared by every page (it is imported once in app/layout.tsx).
// It stays dark forest-green in both light and dark themes.
export default function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-8 text-center sm:px-6 md:flex-row md:justify-between md:text-left">
        {/* Branding + short description */}
        <div>
          <Link href="/" className="text-lg font-extrabold tracking-tight">
            Squad<span className="text-mint">Up</span>
          </Link>
          <p className="mt-1 text-sm text-white/70">
            Find your squad. Play together.
          </p>
        </div>

        {/* Copyright */}
        <p className="text-xs text-white/50">
          © 2026 SquadUp. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
