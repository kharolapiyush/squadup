import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SquadUp — Find your squad. Fill your slots.",
  description:
    "SquadUp helps you discover pickup games, find teammates and book turfs.",
};

// The root layout wraps EVERY page, so Navbar and Footer are written only once.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      {/* flex column + min-h-full: the footer sits at the bottom of short pages */}
      <body className="flex min-h-full flex-col font-sans">
        <Navbar />
        {/* flex-1 makes <main> take all free space, pushing the footer down */}
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
