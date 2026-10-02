import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import HomeHero from "@/components/home/HomeHero";
import TrustFeaturesStrip from "@/components/home/TrustFeaturesStrip";
import CategoryGrid from "@/components/home/CategoryGrid";
import MarketplaceBookCard from "@/components/home/MarketplaceBookCard";
import HowSellingWorksSection from "@/components/home/HowSellingWorksSection";
import SellBannerSection from "@/components/home/SellBannerSection";
import { DEMO_BOOKS } from "@/data/seedData";

export default function HomePage() {
  const featuredBooks = DEMO_BOOKS.slice(0, 8);

  return (
    <div className="space-y-0">
      
      {/* 1. Hero Section with 3D Stack & Search */}
      <HomeHero />

      {/* 2. Trust Features Strip */}
      <TrustFeaturesStrip />

      {/* 3. Browse Categories Grid */}
      <CategoryGrid />

      {/* 4. Featured Bookshelf (Marketplace Catalog) */}
      <section id="books" className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>COMMUNITY FAVORITES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[var(--text-dark)]">
              Featured Bookshelf
            </h2>
          </div>

          <Link
            href="/books"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-600 dark:text-amber-400 hover:underline"
          >
            <span>View All {DEMO_BOOKS.length} Books</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Responsive Grid of Marketplace Books */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredBooks.map((book) => (
            <MarketplaceBookCard key={book.id} book={book} />
          ))}
        </div>

        {/* View full catalog button */}
        <div className="mt-12 text-center">
          <Link
            href="/books"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] text-[var(--text-dark)] hover:border-amber-500 font-bold text-sm shadow-xs transition-all active:scale-95"
          >
            <span>Explore Full Catalog with Filters</span>
            <ArrowRight className="w-4 h-4 text-amber-600" aria-hidden="true" />
          </Link>
        </div>

      </section>

      {/* 5. How Selling Works in 3 Steps */}
      <HowSellingWorksSection />

      {/* 6. Sell Banner Call to Action */}
      <SellBannerSection />

    </div>
  );
}
