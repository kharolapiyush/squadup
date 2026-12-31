"use client"; // needed because we use state (menu open/closed) and the current URL

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

// Centre links: label + route. Each route has a matching folder inside /app.
const navLinks = [
  { label: "Find Games", href: "/find-games" },
  { label: "AI Match", href: "/ai-match" },
  { label: "Turfs", href: "/turfs" },
  { label: "Players", href: "/players" },
  { label: "My Games", href: "/my-games" },
];

// Small reusable icon button used on the right side (bell, settings, avatar)
const iconBtn =
  "flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white";

export default function Navbar() {
  const pathname = usePathname(); // current URL, e.g. "/turfs"
  const [open, setOpen] = useState(false); // is the mobile menu open?

  // A link is "active" when the URL starts with its href
  const isActive = (href: string) => pathname.startsWith(href);

  const linkClass = (href: string) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive(href)
        ? "bg-white/10 text-mint"
        : "text-white/75 hover:bg-white/5 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-forest text-white">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: branding — "Up" is mint green */}
        <Link
          href="/"
          className="text-xl font-extrabold tracking-tight"
          onClick={() => setOpen(false)}
        >
          Squad<span className="text-mint">Up</span>
        </Link>

        {/* Centre: desktop links (hidden below the lg breakpoint) */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right: desktop actions */}
        <div className="hidden items-center gap-1 lg:flex">
          {/* Login / Register (placeholders until authentication is built) */}
          <Link href="/login" className={linkClass("/login")}>
            Log in
          </Link>
          <Link href="/register" className={linkClass("/register")}>
            Register
          </Link>
          <Link
            href="/create-game"
            className="mr-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-mint hover:text-forest"
          >
            + Create Game
          </Link>
          <Link href="/notifications" aria-label="Notifications" className={iconBtn}>
            <BellIcon />
          </Link>
          <Link href="/settings" aria-label="Settings" className={iconBtn}>
            <GearIcon />
          </Link>
          <Link
            href="/profile"
            aria-label="Profile"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-mint text-sm font-bold text-forest"
          >
            A
          </Link>
        </div>

        {/* Mobile: hamburger button (hidden on desktop) */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-white/10 lg:hidden"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {/* Mobile dropdown menu: closes itself when any link is tapped */}
      {open && (
        <div className="border-t border-white/10 px-4 pb-4 pt-2 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className={linkClass(l.href)} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            <Link
              href="/create-game"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-primary px-4 py-2.5 text-center text-sm font-semibold"
            >
              + Create Game
            </Link>
            <div className="mt-2 grid grid-cols-2 gap-1 border-t border-white/10 pt-2">
              {[
                { label: "Notifications", href: "/notifications" },
                { label: "Settings", href: "/settings" },
                { label: "Profile", href: "/profile" },
                { label: "Log in", href: "/login" },
                { label: "Register", href: "/register" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className={linkClass(l.href)} onClick={() => setOpen(false)}>
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

// Simple inline SVG icons (no icon library needed)
function BellIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0" />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z" />
    </svg>
  );
}
