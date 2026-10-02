"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { 
  CheckCircle2, 
  Star, 
  MapPin, 
  Truck, 
  Camera, 
  MessageSquare, 
  ShoppingBag, 
  Zap, 
  Info,
  ShieldCheck,
  ChevronDown
} from "lucide-react";
import { BookCondition, CanonicalBook, SellerListing } from "@/types";
import { formatINR } from "@/lib/formatters";
import { useCart } from "@/context/CartContext";
import AskSellerModal from "./AskSellerModal";
import BookPhotosModal from "./BookPhotosModal";

interface OfferComparisonTableProps {
  book: CanonicalBook;
  offers: SellerListing[];
}

const CONDITION_COLORS: Record<BookCondition, { bg: string; text: string; border: string }> = {
  NEW: { bg: "bg-emerald-500/10", text: "text-emerald-700 dark:text-emerald-400", border: "border-emerald-500/20" },
  LIKE_NEW: { bg: "bg-teal-500/10", text: "text-teal-700 dark:text-teal-400", border: "border-teal-500/20" },
  VERY_GOOD: { bg: "bg-sky-500/10", text: "text-sky-700 dark:text-sky-400", border: "border-sky-500/20" },
  GOOD: { bg: "bg-amber-500/10", text: "text-amber-700 dark:text-amber-400", border: "border-amber-500/20" },
  ACCEPTABLE: { bg: "bg-orange-500/10", text: "text-orange-700 dark:text-orange-400", border: "border-orange-500/20" },
};

const CONDITION_WEIGHT: Record<BookCondition, number> = {
  NEW: 5,
  LIKE_NEW: 4,
  VERY_GOOD: 3,
  GOOD: 2,
  ACCEPTABLE: 1,
};

export default function OfferComparisonTable({ book, offers }: OfferComparisonTableProps) {
  const router = useRouter();
  const { addToCart } = useCart();

  const [selectedCondition, setSelectedCondition] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<"price_asc" | "rating_desc" | "condition_desc">("price_asc");

  // Modals state
  const [activeQuestionOffer, setActiveQuestionOffer] = useState<SellerListing | null>(null);
  const [activePhotosOffer, setActivePhotosOffer] = useState<SellerListing | null>(null);

  // Filter and sort offers
  const filteredAndSortedOffers = useMemo(() => {
    let result = [...offers];

    if (selectedCondition !== "ALL") {
      result = result.filter((o) => o.condition === selectedCondition);
    }

    result.sort((a, b) => {
      if (sortBy === "price_asc") {
        return (a.pricePaise + a.shippingFeePaise) - (b.pricePaise + b.shippingFeePaise);
      }
      if (sortBy === "rating_desc") {
        return b.seller.rating - a.seller.rating;
      }
      if (sortBy === "condition_desc") {
        return CONDITION_WEIGHT[b.condition] - CONDITION_WEIGHT[a.condition];
      }
      return 0;
    });

    return result;
  }, [offers, selectedCondition, sortBy]);

  const handleBuyNow = (listing: SellerListing) => {
    addToCart(listing, book, 1);
    router.push("/checkout");
  };

  return (
    <div id="seller-offers" className="space-y-6">
      
      {/* Table Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[var(--surface-muted)] border border-[var(--border)]">
        
        {/* Condition Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-bold text-[var(--text-muted)] mr-1">Condition:</span>
          
          <button
            type="button"
            onClick={() => setSelectedCondition("ALL")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedCondition === "ALL"
                ? "bg-amber-600 text-white shadow-xs"
                : "bg-[var(--surface-card)] text-[var(--text-secondary)] border border-[var(--border)] hover:border-amber-500"
            }`}
          >
            All Offers ({offers.length})
          </button>

          {(["NEW", "LIKE_NEW", "VERY_GOOD", "GOOD", "ACCEPTABLE"] as BookCondition[]).map((cond) => {
            const count = offers.filter((o) => o.condition === cond).length;
            if (count === 0) return null;

            return (
              <button
                key={cond}
                type="button"
                onClick={() => setSelectedCondition(cond)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCondition === cond
                    ? "bg-amber-600 text-white shadow-xs"
                    : "bg-[var(--surface-card)] text-[var(--text-secondary)] border border-[var(--border)] hover:border-amber-500"
                }`}
              >
                {cond.replace("_", " ")} ({count})
              </button>
            );
          })}
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <label htmlFor="sort-offers" className="text-xs font-bold text-[var(--text-muted)]">
            Sort by:
          </label>
          <div className="relative">
            <select
              id="sort-offers"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="appearance-none pl-3 pr-8 py-1.5 rounded-xl text-xs font-bold bg-[var(--surface-card)] text-[var(--text-dark)] border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
            >
              <option value="price_asc">Lowest Delivered Price</option>
              <option value="rating_desc">Highest Rated Seller</option>
              <option value="condition_desc">Best Condition First</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

      </div>

      {/* Offers Cards List */}
      {filteredAndSortedOffers.length === 0 ? (
        <div className="py-12 text-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface-card)] space-y-3">
          <Info className="w-8 h-8 text-[var(--text-muted)] mx-auto" />
          <h4 className="text-sm font-bold text-[var(--text-dark)]">
            No copies available matching "{selectedCondition.replace("_", " ")}"
          </h4>
          <p className="text-xs text-[var(--text-muted)]">
            Try switching to "All Offers" or check back later.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCondition("ALL")}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-600 text-white hover:bg-amber-700 transition-colors"
          >
            Show All {offers.length} Offers
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAndSortedOffers.map((offer, idx) => {
            const condStyle = CONDITION_COLORS[offer.condition];
            const deliveredPricePaise = offer.pricePaise + offer.shippingFeePaise;
            const isLowestPrice = idx === 0 && sortBy === "price_asc";

            return (
              <div
                key={offer.id}
                className={`relative rounded-2xl border transition-all ${
                  isLowestPrice 
                    ? "border-amber-500/50 bg-[var(--surface-card)] shadow-md shadow-amber-500/5" 
                    : "border-[var(--border)] bg-[var(--surface-card)] hover:border-amber-500/30"
                } p-5 sm:p-6 overflow-hidden`}
              >
                {/* Lowest Price Banner */}
                {isLowestPrice && (
                  <div className="absolute top-0 right-0 px-3 py-1 rounded-bl-xl bg-amber-500 text-slate-950 font-extrabold text-[10px] uppercase tracking-wider shadow-xs">
                    Best Value Offer
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  
                  {/* Col 1: Seller Info & Rating (4 cols) */}
                  <div className="lg:col-span-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-600 to-yellow-500 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                        {offer.seller.displayName.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-sm text-[var(--text-dark)] hover:text-amber-600 transition-colors">
                            {offer.seller.displayName}
                          </span>
                          {offer.seller.verificationStatus === "VERIFIED" && (
                            <span title="Verified Indian Seller">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                          <span className="flex items-center gap-0.5 text-amber-600 dark:text-amber-400 font-semibold">
                            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                            {offer.seller.rating.toFixed(1)}
                          </span>
                          <span>•</span>
                          <span>{offer.seller.salesCount} orders</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                      <MapPin className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
                      <span>Dispatches from {offer.seller.shipFromCity}, {offer.seller.shipFromState}</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
                      <Truck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Ready for dispatch in 24-48 hours</span>
                    </div>
                  </div>

                  {/* Col 2: Condition & Notes & Real Photos (5 cols) */}
                  <div className="lg:col-span-5 space-y-2 border-t lg:border-t-0 lg:border-l border-[var(--border)] pt-4 lg:pt-0 lg:pl-6">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-bold border ${condStyle.bg} ${condStyle.text} ${condStyle.border}`}>
                        {offer.condition.replace("_", " ")}
                      </span>

                      {offer.quantity > 1 && (
                        <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                          {offer.quantity} copies in stock
                        </span>
                      )}
                    </div>

                    {offer.conditionNotes && (
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed italic">
                        "{offer.conditionNotes}"
                      </p>
                    )}

                    <div className="flex items-center gap-3 pt-1">
                      {offer.photos && offer.photos.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setActivePhotosOffer(offer)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline"
                        >
                          <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>View {offer.photos.length} Real Photos</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setActiveQuestionOffer(offer)}
                        className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-dark)] transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Ask Seller</span>
                      </button>
                    </div>
                  </div>

                  {/* Col 3: Price & Actions (3 cols) */}
                  <div className="lg:col-span-3 flex flex-col justify-between items-start lg:items-end gap-3 border-t lg:border-t-0 lg:border-l border-[var(--border)] pt-4 lg:pt-0 lg:pl-6">
                    
                    <div className="text-left lg:text-right">
                      <div className="flex items-baseline gap-2 lg:justify-end">
                        <span className="text-2xl font-black text-[var(--text-dark)] font-display">
                          {formatINR(offer.pricePaise)}
                        </span>
                        {offer.mrpPaise && offer.mrpPaise > offer.pricePaise && (
                          <span className="text-xs text-[var(--text-muted)] line-through">
                            {formatINR(offer.mrpPaise)}
                          </span>
                        )}
                      </div>

                      <div className="text-[11px] text-[var(--text-muted)]">
                        + {formatINR(offer.shippingFeePaise)} shipping ({formatINR(deliveredPricePaise)} total)
                      </div>
                    </div>

                    {/* Buy Actions */}
                    <div className="w-full flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => addToCart(offer, book, 1)}
                        className="w-full py-2.5 px-4 rounded-xl font-bold text-xs bg-amber-600 hover:bg-amber-700 text-white shadow-xs flex items-center justify-center gap-1.5 active:scale-98 transition-all"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Add to Cart</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleBuyNow(offer)}
                        className="w-full py-2 px-4 rounded-xl font-bold text-xs border border-[var(--border)] bg-[var(--surface-muted)] hover:bg-[var(--surface)] text-[var(--text-dark)] hover:border-amber-500 flex items-center justify-center gap-1.5 active:scale-98 transition-all"
                      >
                        <Zap className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                        <span>Buy Now</span>
                      </button>
                    </div>

                  </div>

                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Pre-purchase Ask Seller Modal */}
      {activeQuestionOffer && (
        <AskSellerModal
          isOpen={!!activeQuestionOffer}
          onClose={() => setActiveQuestionOffer(null)}
          listing={activeQuestionOffer}
          book={book}
        />
      )}

      {/* Real Photos Modal */}
      {activePhotosOffer && (
        <BookPhotosModal
          isOpen={!!activePhotosOffer}
          onClose={() => setActivePhotosOffer(null)}
          photos={activePhotosOffer.photos}
          bookTitle={book.title}
          sellerName={activePhotosOffer.seller.displayName}
          condition={activePhotosOffer.condition}
        />
      )}

    </div>
  );
}
