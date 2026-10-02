"use client";

import React from "react";
import Link from "next/link";
import { Star, ShieldCheck, Heart, ArrowRight } from "lucide-react";
import { CanonicalBook } from "@/types";
import { formatINR } from "@/lib/formatters";

interface MarketplaceBookCardProps {
  book: CanonicalBook;
  onToggleWishlist?: (book: CanonicalBook) => void;
  isWishlisted?: boolean;
}

export default function MarketplaceBookCard({
  book,
  onToggleWishlist,
  isWishlisted = false,
}: MarketplaceBookCardProps) {
  return (
    <article className="group relative bg-[var(--surface)] rounded-3xl border border-[var(--border)] p-4 sm:p-5 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
      
      {/* Book Cover Visual */}
      <div className="relative mb-4">
        <Link 
          href={`/books/${book.slug}`}
          className="block focus:outline-none"
          tabIndex={-1}
          aria-hidden="true"
        >
          <div className={`relative w-full h-64 sm:h-72 rounded-2xl bg-gradient-to-br ${book.coverGradient || 'from-amber-600 to-stone-900'} p-5 text-white shadow-md overflow-hidden flex flex-col justify-between border-t border-r border-white/20 select-none group-hover:scale-[1.02] transition-transform duration-300`}>
            
            {/* Realistic spine highlight */}
            <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/50 via-black/20 to-transparent pointer-events-none" />
            
            {/* Top Badge */}
            <div className="flex items-center justify-between z-10 text-[10px] font-bold">
              <span className="uppercase tracking-wider bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full text-stone-200 border border-white/10">
                {book.categoryName || "General"}
              </span>

              <span className="bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full font-black uppercase tracking-wider">
                {book.offerCount} {book.offerCount === 1 ? "Offer" : "Offers"}
              </span>
            </div>

            {/* Typography */}
            <div className="my-auto text-center px-1 z-10">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-tight drop-shadow-sm line-clamp-2">
                {book.title}
              </h3>
              <p className="text-xs text-amber-200/90 mt-2 font-medium truncate">
                by {book.authors}
              </p>
            </div>

            {/* Format info */}
            <div className="flex items-center justify-between z-10 text-[10px] text-stone-300 border-t border-white/10 pt-2">
              <span>{book.format}</span>
              {book.pages && <span>{book.pages} pages</span>}
            </div>

          </div>
        </Link>

        {/* Wishlist Button */}
        {onToggleWishlist && (
          <button
            onClick={() => onToggleWishlist(book)}
            type="button"
            className={`absolute top-3 right-3 p-2 rounded-full shadow-md backdrop-blur-md transition-all active:scale-90 z-20 ${
              isWishlisted
                ? "bg-rose-500 text-white"
                : "bg-white/90 dark:bg-slate-900/90 text-stone-700 dark:text-stone-200 hover:text-rose-500"
            }`}
            aria-label={isWishlisted ? `Remove ${book.title} from wishlist` : `Save ${book.title} to wishlist`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Book Metadata & Pricing */}
      <div className="space-y-3">
        
        {/* Title and Author Link */}
        <div>
          <h3 className="font-display font-bold text-base sm:text-lg text-[var(--text-dark)] line-clamp-1 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
            <Link href={`/books/${book.slug}`}>
              {book.title}
            </Link>
          </h3>
          <p className="text-xs text-[var(--text-muted)] truncate">
            by {book.authors}
          </p>
        </div>

        {/* Offers & Pricing Details (Phase 0 Bug #20 Fix) */}
        <div className="flex items-end justify-between pt-2 border-t border-[var(--border)]">
          <div>
            <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] block tracking-wider">
              Available From
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl sm:text-2xl font-black text-[var(--text-dark)]">
                {formatINR(book.minPricePaise)}
              </span>
            </div>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
              Free shipping available
            </span>
          </div>

          <Link
            href={`/books/${book.slug}`}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white shadow-xs flex items-center gap-1 transition-all active:scale-95"
            aria-label={`View ${book.offerCount} offers for ${book.title} from ${formatINR(book.minPricePaise)}`}
          >
            <span>View Offers</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

      </div>

    </article>
  );
}
