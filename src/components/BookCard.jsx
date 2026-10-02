import React from 'react';
import { Heart, ShoppingBag, Eye, Star, CheckCircle, MapPin, Tag } from 'lucide-react';

export default function BookCard({
  book,
  onOpenBook,
  onAddToCart,
  isInCart,
  onToggleWishlist,
  isWishlisted,
  viewMode = 'grid'
}) {
  const discountPercent = Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100);

  // Condition color mapping
  const getConditionStyle = (cond) => {
    switch (cond) {
      case 'Brand New':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-300';
      case 'Like New':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border-amber-300';
      case 'Very Good':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950/80 dark:text-blue-300 border-blue-300';
      default:
        return 'bg-stone-100 text-stone-800 dark:bg-slate-800 dark:text-slate-300 border-stone-300';
    }
  };

  // List View Layout
  if (viewMode === 'list') {
    return (
      <div className="group relative bg-white dark:bg-slate-900 rounded-2xl border border-stone-200 dark:border-slate-800 p-4 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between">
        
        <div className="flex items-center gap-4 flex-1">
          {/* Miniature Book Cover */}
          <div 
            onClick={() => onOpenBook(book)}
            className={`w-20 h-28 rounded-lg bg-gradient-to-br ${book.cover.bgGradient || 'from-amber-600 to-stone-900'} p-2 text-white shrink-0 cursor-pointer relative shadow-md overflow-hidden group-hover:scale-105 transition-transform`}
          >
            <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-r from-black/40 to-transparent pointer-events-none" />
            <div className="flex flex-col h-full justify-between">
              <span className="text-[8px] uppercase tracking-wider text-stone-200 font-bold">{book.genre}</span>
              <p className="font-display font-bold text-xs text-white leading-tight line-clamp-2">{book.title}</p>
              <span className="text-[8px] text-amber-200">{book.author}</span>
            </div>
          </div>

          {/* Book Information */}
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${getConditionStyle(book.condition)}`}>
                {book.condition}
              </span>
              <span className="text-xs text-stone-500 dark:text-slate-400">
                {book.genre} • {book.format}
              </span>
            </div>

            <h3 
              onClick={() => onOpenBook(book)}
              className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-display hover:text-amber-600 dark:hover:text-amber-400 cursor-pointer transition-colors"
            >
              {book.title}
            </h3>

            <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-300">
              by <span className="font-medium text-slate-800 dark:text-slate-100">{book.author}</span>
            </p>

            {/* Seller & Rating */}
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-stone-500 dark:text-slate-400">
              <span className="flex items-center gap-1 font-medium">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <strong className="text-slate-800 dark:text-slate-200">{book.rating}</strong>
                <span>({book.reviewsCount})</span>
              </span>

              <span>•</span>

              <span className="flex items-center gap-1">
                <span>{book.seller.avatar}</span>
                <span>{book.seller.name}</span>
                {book.seller.verified && (
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500 inline" title="Verified Seller" />
                )}
              </span>

              <span className="hidden sm:inline">•</span>

              <span className="hidden sm:flex items-center gap-1">
                <MapPin className="w-3 h-3 text-stone-400" />
                <span>{book.seller.location}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Pricing and Action Buttons */}
        <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-100 dark:border-slate-800 gap-3">
          <div className="text-left sm:text-right">
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                ${book.price.toFixed(2)}
              </span>
              <span className="text-xs text-stone-400 line-through">
                ${book.originalPrice.toFixed(2)}
              </span>
            </div>
            {discountPercent > 0 && (
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                Save {discountPercent}% vs Retail
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleWishlist(book)}
              className={`p-2 rounded-xl border border-stone-200 dark:border-slate-700 transition-colors ${
                isWishlisted
                  ? 'bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-950/60 dark:border-rose-900 dark:text-rose-400'
                  : 'hover:bg-stone-100 dark:hover:bg-slate-800 text-stone-400 hover:text-stone-600'
              }`}
              title={isWishlisted ? "Remove from Saved" : "Save Book"}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={() => onAddToCart(book)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all active:scale-95 ${
                isInCart
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-amber-600 hover:bg-amber-700 text-white shadow-sm shadow-amber-600/20'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{isInCart ? 'In Cart ✓' : 'Add to Cart'}</span>
            </button>
          </div>
        </div>

      </div>
    );
  }

  // Grid View Layout (Standard Book Card)
  return (
    <div className="book-card-3d group relative bg-white dark:bg-slate-900 rounded-3xl border border-stone-200 dark:border-slate-800 p-4 sm:p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden">
      
      {/* Top Shelf / Cover Preview */}
      <div className="relative mb-4">
        
        {/* Book Cover simulation */}
        <div 
          onClick={() => onOpenBook(book)}
          className={`relative w-full h-64 sm:h-72 rounded-2xl bg-gradient-to-br ${book.cover.bgGradient || 'from-amber-600 to-stone-900'} p-5 text-white cursor-pointer shadow-lg overflow-hidden flex flex-col justify-between border-t border-r border-white/20 select-none group-hover:scale-[1.02] transition-transform duration-300`}
        >
          {/* Realistic Book Spine highlight */}
          <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/50 via-black/20 to-transparent pointer-events-none" />
          
          {/* Subtle light sheen reflection */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />

          {/* Top badges on cover */}
          <div className="flex items-center justify-between z-10">
            <span className="text-[10px] tracking-wider uppercase font-bold bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full text-stone-200 border border-white/10">
              {book.genre}
            </span>

            {discountPercent > 0 && (
              <span className="text-[10px] font-black uppercase tracking-wider bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full shadow-sm">
                Save {discountPercent}%
              </span>
            )}
          </div>

          {/* Book Center Title & Author Typography */}
          <div className="my-auto text-center px-2 z-10">
            <p className="text-[9px] uppercase tracking-widest text-amber-200/90 font-semibold mb-1 line-clamp-1">
              {book.cover.tagline || 'BESTSELLER'}
            </p>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-tight drop-shadow">
              {book.title}
            </h3>
            <p className="text-xs text-stone-200 mt-2 font-medium">
              {book.author}
            </p>
          </div>

          {/* Bottom cover details */}
          <div className="flex items-center justify-between z-10 text-[10px] text-stone-300 border-t border-white/10 pt-2">
            <span>{book.format}</span>
            <span>{book.pages} pages</span>
          </div>

        </div>

        {/* Floating Quick Action Overlay Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-20">
          {/* Wishlist button */}
          <button
            onClick={() => onToggleWishlist(book)}
            className={`p-2 rounded-full shadow-md backdrop-blur-md transition-all active:scale-90 ${
              isWishlisted
                ? 'bg-rose-500 text-white'
                : 'bg-white/90 dark:bg-slate-900/90 text-stone-700 dark:text-stone-200 hover:text-rose-500'
            }`}
            title={isWishlisted ? "Remove from Saved" : "Save Book"}
            aria-label="Wishlist toggle"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>

          {/* Quick View Button */}
          <button
            onClick={() => onOpenBook(book)}
            className="p-2 rounded-full bg-white/90 dark:bg-slate-900/90 text-stone-700 dark:text-stone-200 hover:text-amber-600 shadow-md backdrop-blur-md transition-all active:scale-90"
            title="Quick View Details"
            aria-label="Quick View"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Book Metadata & Seller Info */}
      <div className="space-y-3">
        
        {/* Condition tag & Rating */}
        <div className="flex items-center justify-between">
          <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold border ${getConditionStyle(book.condition)}`}>
            {book.condition}
          </span>

          <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="text-slate-800 dark:text-slate-100">{book.rating}</span>
            <span className="text-[10px] text-stone-400 font-normal">({book.reviewsCount})</span>
          </div>
        </div>

        {/* Book Title */}
        <div>
          <h3 
            onClick={() => onOpenBook(book)}
            className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white line-clamp-1 hover:text-amber-600 dark:hover:text-amber-400 cursor-pointer transition-colors"
          >
            {book.title}
          </h3>
          <p className="text-xs text-stone-500 dark:text-slate-400">
            by {book.author}
          </p>
        </div>

        {/* Seller Info snippet */}
        <div className="flex items-center justify-between py-2 border-y border-stone-100 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-1.5 truncate">
            <span className="text-sm">{book.seller.avatar}</span>
            <span className="font-medium text-slate-700 dark:text-slate-300 truncate">
              {book.seller.name}
            </span>
            {book.seller.verified && (
              <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" title="Verified Seller" />
            )}
          </div>
          <span className="text-[11px] text-stone-400 shrink-0">
            {book.seller.sales} sold
          </span>
        </div>

        {/* Price and Add to Cart action */}
        <div className="flex items-center justify-between pt-1">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                ${book.price.toFixed(2)}
              </span>
              <span className="text-xs text-stone-400 line-through">
                ${book.originalPrice.toFixed(2)}
              </span>
            </div>
            <p className="text-[10px] text-stone-400">
              Free pickup or $2.99 shipping
            </p>
          </div>

          <button
            onClick={() => onAddToCart(book)}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 ${
              isInCart
                ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/20'
                : 'bg-amber-600 hover:bg-amber-700 text-white shadow-sm shadow-amber-600/20'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{isInCart ? 'In Cart ✓' : 'Add to Cart'}</span>
          </button>
        </div>

      </div>

    </div>
  );
}
