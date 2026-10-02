import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Heart, Recycle, ShieldCheck, Users, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About ReadShelf | India's Sustainable Book Marketplace",
  description: "Learn about the mission behind ReadShelf: making reading accessible, reducing paper waste, and building a thriving community of book lovers across India.",
};

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 font-bold text-xs border border-amber-500/20">
          <Heart className="w-4 h-4 text-rose-500 fill-current" />
          <span>OUR MISSION & STORY</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-[var(--text-dark)] tracking-tight">
          Giving Every Book a Continuous Journey
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
          Millions of incredible books sit forgotten on Indian bookshelves after a single read, while other readers search for affordable copies. We built ReadShelf to connect them.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-[var(--surface-card)] border border-[var(--border)] space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
            <Recycle className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold font-display text-[var(--text-dark)]">
            Circular Economy
          </h2>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Every pre-loved book re-read saves paper, water, and shipping emissions compared to freshly printed new editions.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-[var(--surface-card)] border border-[var(--border)] space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold font-display text-[var(--text-dark)]">
            Safe Escrow Model
          </h2>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Eliminating the anxiety of peer-to-peer buying with held escrow payments, 7-day returns, and condition verification.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-[var(--surface-card)] border border-[var(--border)] space-y-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold font-display text-[var(--text-dark)]">
            Pan-India Community
          </h2>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            From college students in Pune to bibliophiles in Kolkata and Bengaluru, connecting readers nationwide.
          </p>
        </div>
      </div>

      <div className="p-8 sm:p-10 rounded-3xl bg-[var(--surface-muted)] border border-[var(--border)] text-center space-y-4">
        <h3 className="text-xl sm:text-2xl font-bold font-display text-[var(--text-dark)]">
          Join India's Book Marketplace Today
        </h3>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-lg mx-auto">
          Start browsing pre-loved bestsellers or list your own shelf in less than 60 seconds with zero upfront fees.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/books"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-colors"
          >
            Browse Bookshelf
          </Link>
          <Link
            href="/sell"
            className="w-full sm:w-auto px-6 py-3 rounded-xl border border-[var(--border)] text-[var(--text-dark)] hover:bg-[var(--surface)] font-bold text-xs transition-colors"
          >
            List a Book for Sale
          </Link>
        </div>
      </div>

    </div>
  );
}
