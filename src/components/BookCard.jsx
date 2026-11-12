import React, { useState } from 'react';
import { HeartIcon, ShoppingBagIcon, EyeIcon, StarIcon, CheckCircleIcon, MapPinIcon } from './icons';
import { formatPrice, STANDARD_SHIPPING_FEE } from '../utils/currency';

export default function BookCard({
  book,
  onOpenBook,
  onAddToCart,
  isInCart,
  onToggleWishlist,
  isWishlisted,
  viewMode = 'grid'
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const discountPercent = Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100);

  const getConditionBadge = (cond) => {
    switch (cond) {
      case 'Brand New':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800';
      case 'Like New':
        return 'bg-[#ede8dd] text-[#78350f] dark:bg-[#20252c] dark:text-[#fde68a] border-[#ded7c8] dark:border-[#2c333d]';
      case 'Very Good':
        return 'bg-blue-100 text-blue-900 dark:bg-blue-950/70 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      default:
        return 'bg-stone-100 text-stone-800 dark:bg-[#20252c] dark:text-stone-300 border-stone-200 dark:border-[#2c333d]';
    }
  };

  const sellerInitials = book.seller?.initials || (book.seller?.name ? book.seller.name.substring(0, 2).toUpperCase() : 'SE');
  const coverUrl = book.coverImage || (book.isbn ? `https://covers.openlibrary.org/b/isbn/${book.isbn.replace(/[^0-9]/g, '')}-M.jpg` : null);

  // List View Layout
  if (viewMode === 'list') {
    return (
      <div className="relative bg-[#faf8f5] dark:bg-[#181b20] rounded-lg border border-[#ded7c8] dark:border-[#2c333d] hover:border-[#b45309] dark:hover:border-[#b45309] p-4 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between">
        
        <div className="flex items-center gap-4 flex-1 min-w-0">
          {/* Miniature Real Book Cover */}
          <div 
            onClick={() => onOpenBook(book)}
            className={`w-16 h-22 rounded ${book.cover?.bgColor || 'bg-[#78350f]'} shrink-0 cursor-pointer relative border border-[#ded7c8] dark:border-[#2c333d] overflow-hidden flex flex-col justify-between`}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter') onOpenBook(book); }}
          >
            {coverUrl && !imageFailed ? (
              <img 
                src={coverUrl} 
                alt={book.title}
                className="w-full h-full object-cover"
                loading="lazy"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <div className="p-2 h-full flex flex-col justify-between text-[#faf8f5]">
                <span className="text-[7px] uppercase font-bold text-amber-200">{book.genre}</span>
                <p className="font-display font-bold text-[9px] text-white leading-tight line-clamp-2">{book.title}</p>
                <span className="text-[7px] text-stone-300">{book.author}</span>
              </div>
            )}
          </div>

          {/* Book Information */}
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-[10px] px-2 py-0.5 rounded font-bold border ${getConditionBadge(book.condition)}`}>
                {book.condition}
              </span>
              <span className="text-xs text-stone-500">
                {book.genre} &bull; {book.format}
              </span>
            </div>

            <h3 
              onClick={() => onOpenBook(book)}
              className="text-base font-bold text-[#1c1917] dark:text-[#f4f2ed] font-display hover:text-[#b45309] dark:hover:text-[#b45309] cursor-pointer"
            >
              {book.title}
            </h3>

            <p className="text-xs text-stone-600 dark:text-stone-300">
              by <span className="font-medium text-[#1c1917] dark:text-[#f4f2ed]">{book.author}</span>
            </p>

            {/* Seller & Rating */}
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-stone-500">
              <span className="flex items-center gap-1 font-medium">
                <StarIcon size={12} className="text-[#b45309]" />
                <strong className="text-[#1c1917] dark:text-[#f4f2ed]">{book.rating}</strong>
                <span>({book.reviewsCount})</span>
              </span>

              <span>&bull;</span>

              <span className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded bg-[#ede8dd] dark:bg-[#20252c] text-[#78350f] dark:text-[#fde68a] text-[9px] font-bold flex items-center justify-center">
                  {sellerInitials}
                </span>
                <span>{book.seller.name}</span>
                {book.seller.verified && (
                  <CheckCircleIcon size={13} className="text-emerald-700 dark:text-emerald-400" />
                )}
              </span>

              <span className="hidden sm:inline">&bull;</span>

              <span className="hidden sm:flex items-center gap-1">
                <MapPinIcon size={12} className="text-stone-400" />
                <span>{book.seller.location}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Pricing and Action Buttons */}
        <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-[#ded7c8] dark:border-[#2c333d] gap-3 shrink-0">
          <div className="text-left sm:text-right">
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg sm:text-xl font-bold font-display text-[#1c1917] dark:text-[#f4f2ed]">
                {formatPrice(book.price)}
              </span>
              <span className="text-xs text-stone-400 line-through">
                {formatPrice(book.originalPrice)}
              </span>
            </div>
            {discountPercent > 0 && (
              <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-400">
                Save {discountPercent}% vs Retail
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleWishlist(book)}
              className={`p-2 rounded border border-[#ded7c8] dark:border-[#2c333d] ${
                isWishlisted
                  ? 'bg-[#991b1b] text-white border-[#991b1b]'
                  : 'hover:bg-[#ede8dd] dark:hover:bg-[#20252c] text-stone-500'
              }`}
              title={isWishlisted ? "Remove from Saved" : "Save Book"}
              aria-label="Wishlist toggle"
            >
              <HeartIcon size={15} filled={isWishlisted} />
            </button>

            <button
              type="button"
              onClick={() => onAddToCart(book)}
              className={`px-3 py-2 rounded text-xs font-semibold flex items-center gap-1.5 ${
                isInCart
                  ? 'bg-emerald-800 text-white'
                  : 'bg-[#b45309] hover:bg-[#92400e] text-[#faf8f5]'
              }`}
            >
              <ShoppingBagIcon size={14} />
              <span>{isInCart ? 'In Cart' : 'Add to Cart'}</span>
            </button>
          </div>
        </div>

      </div>
    );
  }

  // Grid View Layout (Standard Book Card)
  return (
    <div className="relative bg-[#faf8f5] dark:bg-[#181b20] rounded-lg border border-[#ded7c8] dark:border-[#2c333d] hover:border-[#b45309] dark:hover:border-[#b45309] p-4 flex flex-col justify-between overflow-hidden">
      
      {/* Top Book Cover Display */}
      <div className="relative mb-3.5">
        
        {/* Book Cover Container */}
        <div 
          onClick={() => onOpenBook(book)}
          className={`relative w-full h-64 sm:h-72 rounded ${book.cover?.bgColor || 'bg-[#78350f]'} cursor-pointer overflow-hidden border border-[#ded7c8] dark:border-[#2c333d] select-none flex items-center justify-center`}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter') onOpenBook(book); }}
        >
          {coverUrl && !imageFailed ? (
            <img 
              src={coverUrl} 
              alt={book.title}
              className="w-full h-full object-cover object-center"
              loading="lazy"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="p-5 h-full w-full flex flex-col justify-between text-[#faf8f5]">
              <div className="text-[10px] uppercase font-bold tracking-wider text-amber-200">
                {book.genre}
              </div>
              <div className="my-auto text-center px-1">
                <h3 className="font-display font-bold text-xl text-white leading-tight">
                  {book.title}
                </h3>
                <p className="text-xs text-stone-200 mt-2 font-medium">
                  {book.author}
                </p>
              </div>
              <div className="flex justify-between text-[10px] text-stone-300 border-t border-white/20 pt-2">
                <span>{book.format}</span>
                <span>{book.pages} pages</span>
              </div>
            </div>
          )}

          {/* Top badges on cover */}
          <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between z-10 pointer-events-none">
            <span className={`text-[10px] px-2 py-0.5 rounded font-bold border ${getConditionBadge(book.condition)}`}>
              {book.condition}
            </span>

            {discountPercent > 0 && (
              <span className="text-[10px] font-bold uppercase tracking-wider bg-[#faf8f5] text-[#1c1917] px-2 py-0.5 rounded border border-[#ded7c8]">
                {discountPercent}% Off
              </span>
            )}
          </div>

        </div>

        {/* Floating Quick Action Overlay Buttons */}
        <div className="absolute top-2 right-2 flex flex-col gap-1.5 z-20">
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onToggleWishlist(book); }}
            className={`p-1.5 rounded border border-[#ded7c8] dark:border-[#2c333d] ${
              isWishlisted
                ? 'bg-[#991b1b] text-white border-[#991b1b]'
                : 'bg-[#faf8f5] dark:bg-[#181b20] text-stone-700 dark:text-stone-300 hover:text-[#991b1b]'
            }`}
            title={isWishlisted ? "Remove from Saved" : "Save Book"}
            aria-label="Wishlist toggle"
          >
            <HeartIcon size={14} filled={isWishlisted} />
          </button>

          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onOpenBook(book); }}
            className="p-1.5 rounded bg-[#faf8f5] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d] text-stone-700 dark:text-stone-300 hover:text-[#b45309]"
            title="Inspect Book Details"
            aria-label="Inspect Book Details"
          >
            <EyeIcon size={14} />
          </button>
        </div>

      </div>

      {/* Book Metadata & Seller Info */}
      <div className="space-y-2.5">
        
        {/* Book Title & Author */}
        <div>
          <h3 
            onClick={() => onOpenBook(book)}
            className="font-display font-bold text-base text-[#1c1917] dark:text-[#f4f2ed] line-clamp-1 hover:text-[#b45309] cursor-pointer"
          >
            {book.title}
          </h3>
          <p className="text-xs text-stone-500">
            by {book.author} &bull; <span className="font-medium text-stone-600 dark:text-stone-400">{book.format}</span>
          </p>
        </div>

        {/* Seller Info snippet */}
        <div className="flex items-center justify-between py-1.5 border-y border-[#ded7c8] dark:border-[#2c333d] text-xs">
          <div className="flex items-center gap-1.5 truncate">
            <span className="w-4 h-4 rounded bg-[#ede8dd] dark:bg-[#20252c] text-[#78350f] dark:text-[#fde68a] text-[9px] font-bold flex items-center justify-center shrink-0">
              {sellerInitials}
            </span>
            <span className="font-medium text-[#1c1917] dark:text-[#f4f2ed] truncate">
              {book.seller.name}
            </span>
            {book.seller.verified && (
              <CheckCircleIcon size={13} className="text-emerald-700 dark:text-emerald-400 shrink-0" />
            )}
          </div>
          <span className="text-[11px] text-stone-500 shrink-0">
            {book.seller.location}
          </span>
        </div>

        {/* Price and Add to Cart action */}
        <div className="flex items-center justify-between pt-1">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg sm:text-xl font-bold font-display text-[#1c1917] dark:text-[#f4f2ed]">
                {formatPrice(book.price)}
              </span>
              <span className="text-xs text-stone-400 line-through">
                {formatPrice(book.originalPrice)}
              </span>
            </div>
            <p className="text-[10px] text-stone-500">
              Pickup or {formatPrice(STANDARD_SHIPPING_FEE)} shipping
            </p>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(book)}
            className={`px-3 py-2 rounded text-xs font-semibold flex items-center gap-1.5 ${
              isInCart
                ? 'bg-emerald-800 text-white'
                : 'bg-[#b45309] hover:bg-[#92400e] text-[#faf8f5]'
            }`}
          >
            <ShoppingBagIcon size={14} />
            <span>{isInCart ? 'In Cart' : 'Add to Cart'}</span>
          </button>
        </div>

      </div>

    </div>
  );
}
