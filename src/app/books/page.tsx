"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { 
  Search, 
  SlidersHorizontal, 
  ArrowUpDown, 
  RotateCcw, 
  PlusCircle, 
  CheckCircle,
  Truck
} from "lucide-react";
import MarketplaceBookCard from "@/components/home/MarketplaceBookCard";
import { DEMO_BOOKS, DEMO_CATEGORIES } from "@/data/seedData";
import { BookCondition, INDIAN_STATES } from "@/types";

export default function BooksPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedCondition, setSelectedCondition] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [freeShippingOnly, setFreeShippingOnly] = useState(false);

  // Compute filtered & sorted books
  const filteredBooks = useMemo(() => {
    let result = [...DEMO_BOOKS];

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.authors.toLowerCase().includes(q) ||
          b.categoryName?.toLowerCase().includes(q) ||
          b.isbn13?.includes(q)
      );
    }

    // Category filter
    if (selectedCategory !== "all") {
      result = result.filter((b) => b.categoryId === selectedCategory);
    }

    // Price range in paise
    if (priceRange === "under-200") {
      result = result.filter((b) => b.minPricePaise < 20000);
    } else if (priceRange === "200-400") {
      result = result.filter((b) => b.minPricePaise >= 20000 && b.minPricePaise <= 40000);
    } else if (priceRange === "over-400") {
      result = result.filter((b) => b.minPricePaise > 40000);
    }

    // Sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.minPricePaise - b.minPricePaise);
        break;
      case "price-high":
        result.sort((a, b) => b.minPricePaise - a.minPricePaise);
        break;
      case "offers":
        result.sort((a, b) => b.offerCount - a.offerCount);
        break;
      case "year":
        result.sort((a, b) => (b.publishedYear || 0) - (a.publishedYear || 0));
        break;
      default:
        // Featured
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, priceRange, sortBy]);

  const isFiltered = Boolean(
    searchQuery.trim() !== "" ||
    selectedCategory !== "all" ||
    selectedCondition !== "all" ||
    priceRange !== "all" ||
    freeShippingOnly ||
    sortBy !== "featured"
  );

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedCondition("all");
    setPriceRange("all");
    setSortBy("featured");
    setFreeShippingOnly(false);
  };

  return (
    <div className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-[var(--text-dark)]">
          Browse Book Marketplace
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Explore canonical editions, compare seller condition reports, and buy with buyer protection.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[var(--surface)] rounded-3xl border border-[var(--border)] p-4 sm:p-5 shadow-xs mb-8 space-y-4">
        
        {/* Search & Sort Controls */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, author, category, or ISBN..."
              className="w-full pl-9 pr-10 py-2.5 text-sm bg-[var(--surface-muted)] rounded-xl border border-[var(--border)] text-[var(--text-dark)] placeholder-[var(--text-muted)] focus:outline-none focus:border-amber-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[var(--text-muted)] hover:text-[var(--text-dark)] font-semibold"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[var(--text-muted)] font-medium hidden sm:inline">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 text-xs sm:text-sm bg-[var(--surface-muted)] rounded-xl border border-[var(--border)] text-[var(--text-dark)] focus:outline-none focus:border-amber-500 cursor-pointer"
            >
              <option value="featured">Featured First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="offers">Most Offers Available</option>
              <option value="year">Recently Published</option>
            </select>
          </div>

        </div>

        {/* Filter Badges & Selectors */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border)] text-xs">
          
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Category Select */}
            <div className="flex items-center gap-1.5">
              <span className="text-[var(--text-muted)] font-medium">Genre:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-2.5 py-1.5 bg-[var(--surface-muted)] rounded-lg border border-[var(--border)] text-[var(--text-dark)] focus:outline-none focus:border-amber-500 cursor-pointer"
              >
                <option value="all">All Genres</option>
                {DEMO_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-[var(--text-muted)] font-medium">Price:</span>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="px-2.5 py-1.5 bg-[var(--surface-muted)] rounded-lg border border-[var(--border)] text-[var(--text-dark)] focus:outline-none focus:border-amber-500 cursor-pointer"
              >
                <option value="all">Any Price</option>
                <option value="under-200">Under ₹200</option>
                <option value="200-400">₹200 to ₹400</option>
                <option value="over-400">Over ₹400</option>
              </select>
            </div>

            {/* Free Shipping Checkbox */}
            <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[var(--surface-muted)] rounded-lg border border-[var(--border)] cursor-pointer text-[var(--text-dark)]">
              <input
                type="checkbox"
                checked={freeShippingOnly}
                onChange={(e) => setFreeShippingOnly(e.target.checked)}
                className="w-3.5 h-3.5 rounded text-amber-600 focus:ring-amber-500"
              />
              <span className="flex items-center gap-1 font-medium">
                <Truck className="w-3.5 h-3.5 text-blue-500" aria-hidden="true" />
                Free Shipping Available
              </span>
            </label>

          </div>

          {/* Reset Filters & Results Count */}
          <div className="flex items-center gap-4 ml-auto">
            <span aria-live="polite" className="text-[var(--text-muted)] font-medium">
              Showing <strong className="text-[var(--text-dark)]">{filteredBooks.length}</strong> {filteredBooks.length === 1 ? "book" : "books"}
            </span>

            {isFiltered && (
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 hover:underline font-bold"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>

        </div>

      </div>

      {/* Books Grid / Empty State */}
      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredBooks.map((book) => (
            <MarketplaceBookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        /* Empty State with "Sell this book" prompt (Phase 0 Bug #11 Fix) */
        <div className="bg-[var(--surface)] rounded-3xl border border-dashed border-[var(--border)] p-12 text-center max-w-lg mx-auto my-8 space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
            <Search className="w-8 h-8" aria-hidden="true" />
          </div>
          <h2 className="font-display font-bold text-xl text-[var(--text-dark)]">
            No books found matching your criteria
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
            We couldn't find any listings for this filter. If you own this title, list it now—readers are searching for it!
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={resetFilters}
              className="px-4 py-2.5 rounded-xl bg-[var(--surface-muted)] text-[var(--text-dark)] font-bold text-xs"
            >
              Clear All Filters
            </button>
            <Link
              href="/sell"
              className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs"
            >
              <PlusCircle className="w-4 h-4" aria-hidden="true" />
              <span>Sell This Book on ReadShelf</span>
            </Link>
          </div>
        </div>
      )}

    </div>
  );
}
