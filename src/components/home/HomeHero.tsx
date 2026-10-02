"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, PlusCircle, ArrowRight, Sparkles, BookOpen } from "lucide-react";
import { formatINR } from "@/lib/formatters";
import { DEMO_BOOKS } from "@/data/seedData";

export default function HomeHero() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<typeof DEMO_BOOKS>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showCombobox, setShowCombobox] = useState(false);
  const comboboxRef = useRef<HTMLDivElement>(null);

  // Debounced search logic (Phase 0 Bug #11 Fix)
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      setShowCombobox(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(() => {
      const q = searchQuery.toLowerCase().trim();
      const matches = DEMO_BOOKS.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.authors.toLowerCase().includes(q) ||
          b.categoryName?.toLowerCase().includes(q) ||
          b.isbn13?.includes(q)
      ).slice(0, 5);

      setSuggestions(matches);
      setIsSearching(false);
      setShowCombobox(true);
    }, 200);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Click outside listener for combobox
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (comboboxRef.current && !comboboxRef.current.contains(e.target as Node)) {
        setShowCombobox(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/books?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const heroBooks = DEMO_BOOKS.slice(0, 3);

  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24 border-b border-[var(--border)]">
      
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-400/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100/90 dark:bg-amber-950/60 border border-amber-300/60 dark:border-amber-700/50 text-amber-900 dark:text-amber-300 text-xs sm:text-sm font-semibold tracking-wide">
              <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400 animate-pulse" aria-hidden="true" />
              <span>India's Dedicated Book Marketplace</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-[var(--text-dark)] leading-[1.15]">
              Give books a second chapter.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-500 to-amber-700 dark:from-amber-400 dark:via-orange-300 dark:to-yellow-400">
                Buy & sell across India.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Connect directly with avid readers and independent bookshops. Save up to <strong>70% off retail</strong> on pre-owned and new books, or declutter your shelf with zero listing fees and protected escrow payouts.
            </p>

            {/* Accessible Search Combobox (Phase 0 Bug #11 & #6 Fixes) */}
            <div ref={comboboxRef} className="relative max-w-xl mx-auto lg:mx-0">
              <form onSubmit={handleSearchSubmit}>
                <div className="relative flex items-center shadow-lg shadow-stone-200/50 dark:shadow-none rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-1.5 focus-within:ring-2 focus-within:ring-amber-500/40 focus-within:border-amber-500 transition-all">
                  <label htmlFor="hero-book-search" className="sr-only">
                    Search for books, authors, genres, or ISBN
                  </label>
                  <Search className="w-5 h-5 ml-3 text-[var(--text-muted)]" aria-hidden="true" />
                  <input
                    id="hero-book-search"
                    type="search"
                    role="combobox"
                    aria-expanded={showCombobox}
                    aria-autocomplete="list"
                    aria-controls="hero-search-suggestions"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by title, author, genre, or ISBN..."
                    className="w-full bg-transparent px-3 py-2 text-sm sm:text-base text-[var(--text-dark)] placeholder-[var(--text-muted)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm flex items-center gap-1.5 transition-all active:scale-95 shrink-0"
                  >
                    <span>Search</span>
                  </button>
                </div>
              </form>

              {/* Screen reader live search announcement */}
              <div aria-live="polite" className="sr-only">
                {showCombobox && suggestions.length > 0
                  ? `${suggestions.length} suggestions found.`
                  : showCombobox && searchQuery
                  ? "No suggestions found."
                  : ""}
              </div>

              {/* Combobox Dropdown */}
              {showCombobox && (
                <ul
                  id="hero-search-suggestions"
                  role="listbox"
                  className="absolute left-0 right-0 top-full mt-2 bg-[var(--surface-raised)] border border-[var(--border)] rounded-2xl shadow-xl overflow-hidden z-50 divide-y divide-[var(--border)] animate-fade-in"
                >
                  {suggestions.length > 0 ? (
                    suggestions.map((book) => (
                      <li key={book.id} role="option" aria-selected="false">
                        <Link
                          href={`/books/${book.slug}`}
                          onClick={() => setShowCombobox(false)}
                          className="flex items-center justify-between p-3 hover:bg-[var(--surface-muted)] transition-colors text-left"
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-10 rounded-sm bg-gradient-to-br ${book.coverGradient} flex items-center justify-center text-white text-[8px] font-bold shrink-0`}>
                              📖
                            </div>
                            <div>
                              <p className="text-xs sm:text-sm font-bold text-[var(--text-dark)] line-clamp-1">
                                {book.title}
                              </p>
                              <p className="text-[11px] text-[var(--text-muted)]">
                                by {book.authors} • {book.categoryName}
                              </p>
                            </div>
                          </div>
                          <div className="text-right shrink-0 pl-2">
                            <span className="text-xs font-bold text-[var(--text-dark)]">
                              from {formatINR(book.minPricePaise)}
                            </span>
                            <span className="text-[10px] text-[var(--text-muted)] block">
                              {book.offerCount} offers
                            </span>
                          </div>
                        </Link>
                      </li>
                    ))
                  ) : (
                    <li className="p-4 text-center text-xs text-[var(--text-muted)]">
                      <p>No listings found for "{searchQuery}".</p>
                      <Link
                        href="/sell"
                        className="inline-block mt-2 font-bold text-amber-600 hover:underline"
                      >
                        Have this book? Be the first to sell it →
                      </Link>
                    </li>
                  )}
                </ul>
              )}
            </div>

            {/* CTA Buttons: Browse & Sell (Phase 0 Bug #19 Fix) */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                href="/books"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-stone-100 font-bold text-sm shadow-md transition-all active:scale-95"
              >
                <span>Browse Marketplace</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                href="/sell"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700/60 font-bold text-sm transition-all active:scale-95"
              >
                <PlusCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <span>Sell a Book (0% Fee)</span>
              </Link>
            </div>

            {/* Verified Trust Badges */}
            <div className="pt-4 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 border-t border-[var(--border)]">
              <div>
                <p className="text-xl sm:text-2xl font-bold font-display text-[var(--text-dark)]">12,500+</p>
                <p className="text-xs text-[var(--text-muted)]">Books Circulated</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold font-display text-[var(--text-dark)]">Up to 70%</p>
                <p className="text-xs text-[var(--text-muted)]">Reader Savings</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold font-display text-[var(--text-dark)]">7 Days</p>
                <p className="text-xs text-[var(--text-muted)]">Buyer Protection</p>
              </div>
            </div>

          </div>

          {/* Right Column: Fluid 3D Book Shelf (Phase 0 Bug #6 & #16 Fixes) */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full max-w-sm sm:max-w-md h-[340px] sm:h-[400px] flex items-center justify-center">
              
              {/* Soft glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 via-orange-500/10 to-indigo-500/20 rounded-3xl blur-2xl -z-10" />

              {/* 3 Real Canonical Books Layered with real data */}
              {heroBooks.map((book, idx) => {
                const zIndex = idx === 1 
                  ? "z-30 scale-105 shadow-2xl" 
                  : idx === 0 
                  ? "z-20 -translate-x-12 sm:-translate-x-16 rotate-[-6deg]" 
                  : "z-10 translate-x-12 sm:translate-x-16 rotate-[6deg]";

                return (
                  <Link
                    key={book.id}
                    href={`/books/${book.slug}`}
                    className={`hero-book-card absolute select-none ${zIndex}`}
                    style={{
                      transformOrigin: "bottom center",
                      bottom: idx === 1 ? "25px" : "35px",
                    }}
                    title={`View ${book.title} (from ${formatINR(book.minPricePaise)})`}
                  >
                    <div className={`w-44 sm:w-52 h-64 sm:h-76 rounded-r-xl rounded-l-sm bg-gradient-to-br ${book.coverGradient} p-4 text-white flex flex-col justify-between shadow-2xl border-r-2 border-t border-b border-stone-800 relative overflow-hidden group`}>
                      
                      {/* Left spine binding shadow */}
                      <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/60 to-transparent pointer-events-none" />

                      <div className="flex justify-between items-start">
                        <span className="text-[9px] uppercase tracking-wider font-extrabold bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-full text-stone-200">
                          {book.categoryName}
                        </span>
                        <span className="text-xs font-bold text-amber-300 bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded-md">
                          from {formatINR(book.minPricePaise)}
                        </span>
                      </div>

                      <div className="my-auto text-center px-1">
                        <h2 className="font-display font-bold text-base sm:text-xl text-white leading-tight drop-shadow-md">
                          {book.title}
                        </h2>
                        <p className="text-xs text-amber-200/90 font-medium mt-1 truncate">
                          {book.authors}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-stone-200">
                        <span>{book.offerCount} Offers</span>
                        <span className="text-amber-400 font-bold">★ 4.9</span>
                      </div>

                    </div>
                  </Link>
                );
              })}

              <div className="absolute -bottom-2 text-xs font-medium text-[var(--text-muted)] bg-[var(--surface-raised)]/90 px-3 py-1 rounded-full border border-[var(--border)] shadow-xs">
                ✨ Click any title to compare offers
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
