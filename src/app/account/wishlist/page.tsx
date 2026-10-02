"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Heart, Trash2, ArrowRight, BookOpen } from "lucide-react";
import { DEMO_BOOKS } from "@/data/seedData";
import { formatINR } from "@/lib/formatters";

export default function WishlistPage() {
  const [wishlistBooks, setWishlistBooks] = useState<any[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("readshelf-wishlist-items");
      if (stored) {
        const ids = JSON.parse(stored);
        if (Array.isArray(ids)) {
          const matched = DEMO_BOOKS.filter((b) => ids.includes(b.id));
          setWishlistBooks(matched.length > 0 ? matched : DEMO_BOOKS.slice(0, 3));
          return;
        }
      }
    } catch {
      // Ignored
    }
    // Default demo saved books if empty
    setWishlistBooks(DEMO_BOOKS.slice(0, 3));
  }, []);

  const handleRemove = (bookId: string) => {
    setWishlistBooks((prev) => prev.filter((b) => b.id !== bookId));
    try {
      const stored = localStorage.getItem("readshelf-wishlist-items");
      if (stored) {
        const ids = JSON.parse(stored);
        const filtered = ids.filter((id: string) => id !== bookId);
        localStorage.setItem("readshelf-wishlist-items", JSON.stringify(filtered));
        window.dispatchEvent(new Event("readshelf-wishlist-updated"));
      }
    } catch {
      // Ignored
    }
  };

  return (
    <div className="py-10 sm:py-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      <div className="flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-500 mb-1">
            <Heart className="w-4 h-4 fill-current" />
            <span>SAVED FOR LATER</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-[var(--text-dark)]">
            My Wishlist ({wishlistBooks.length})
          </h1>
        </div>

        <Link
          href="/books"
          className="text-xs font-bold text-amber-600 hover:underline"
        >
          Explore More Books →
        </Link>
      </div>

      {wishlistBooks.length === 0 ? (
        <div className="py-16 text-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface-card)] space-y-3">
          <BookOpen className="w-10 h-10 text-[var(--text-muted)] mx-auto opacity-50" />
          <h3 className="text-base font-bold text-[var(--text-dark)]">Your wishlist is empty</h3>
          <p className="text-xs text-[var(--text-muted)] max-w-xs mx-auto">
            Save books you love to keep an eye on seller price drops and condition offers.
          </p>
          <Link
            href="/books"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-amber-600 text-white font-bold text-xs shadow-xs"
          >
            <span>Browse Marketplace</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistBooks.map((book) => (
            <div
              key={book.id}
              className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] flex flex-col justify-between space-y-4 shadow-xs hover:border-amber-500/40 transition-colors"
            >
              <div className="flex gap-4">
                <div className={`w-16 h-24 rounded-lg bg-gradient-to-tr ${book.coverGradient || "from-amber-700 to-stone-900"} flex flex-col justify-between p-2 text-white shrink-0 shadow-xs`}>
                  <span className="text-[7px] font-bold uppercase tracking-wider opacity-80">{book.categoryName}</span>
                  <span className="text-[9px] font-extrabold line-clamp-2 leading-tight">{book.title}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                    {book.categoryName}
                  </span>
                  <h3 className="text-sm font-bold text-[var(--text-dark)] leading-snug line-clamp-2 mt-0.5">
                    {book.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                    By {book.authors}
                  </p>

                  <div className="mt-2 text-sm font-extrabold text-[var(--text-dark)]">
                    from {formatINR(book.minPricePaise)}
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleRemove(book.id)}
                  className="text-xs text-[var(--text-muted)] hover:text-rose-500 p-1 flex items-center gap-1 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>

                <Link
                  href={`/books/${book.slug}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-colors"
                >
                  <span>Compare Offers</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
