import { conditionOf, displayPrice, offerPrice } from '../lib/catalogue';
import { memo } from 'react';
import BookCover from './BookCover';
import { flyToCart, revealOnce, tilt } from '../lib/motion';
import { HeartIcon, ShoppingBagIcon } from './icons';
import { formatPriceOrUnavailable } from '../utils/currency';

function BookCard({
  book,
  onOpenBook,
  onAddToCart,
  isInCart = false,
  detailPreview = false,
  onToggleWishlist,
  isWishlisted = false,
  viewMode = 'grid'
}) {
  const price = offerPrice(book);
  const viewOnly = detailPreview || price === null;
  const status = price === null ? 'Catalogue only' : conditionOf(book) || 'Available';
  const amount = displayPrice(book);
  const priceLabel = (price === null && amount != null ? 'Ref. ' : '') + formatPriceOrUnavailable(amount);
  function add(event) {
    if (viewOnly) return onOpenBook(book);
    onAddToCart({ ...book, price, retailPrice: price });
    flyToCart(event.currentTarget);
  }


  const getConditionBadge = (cond) => {
    switch (cond) {
      case 'Brand New':
        return 'bg-[color-mix(in_srgb,var(--rs-color-success)_12%,transparent)] text-[var(--rs-color-success)] border-[color-mix(in_srgb,var(--rs-color-success)_30%,transparent)]';
      case 'Like New':
        return 'bg-[color-mix(in_srgb,var(--rs-color-primary)_12%,transparent)] text-[var(--rs-color-primary)] border-[color-mix(in_srgb,var(--rs-color-primary)_30%,transparent)]';
      default:
        return 'bg-[var(--rs-color-surface-soft)] text-[var(--rs-color-text-soft)] border-[var(--rs-color-border)]';
    }
  };

  // List View Layout
  if (viewMode === 'list') {
    return (
      <div ref={revealOnce} {...tilt} className="book-card bg-[var(--rs-color-surface)] border border-[var(--rs-color-border)] rounded-[var(--rs-border-radius-lg)] hover:border-[var(--rs-color-primary)] dark:hover:border-[var(--rs-color-primary)] p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between transition-colors">
        
        <div className="flex items-center gap-4 flex-1 min-w-0">
          {/* Miniature Real Book Cover Frame */}
          <div 
            onClick={() => onOpenBook(book)}
            className="w-16 h-24 rounded bg-[var(--rs-color-surface-soft)] shrink-0 cursor-pointer relative border border-[var(--rs-color-border)] overflow-hidden flex items-center justify-center"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpenBook(book); } }}
          >
            <BookCover book={book} />
          </div>

          {/* Book Information */}
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-[10px] px-2 py-0.2 rounded font-semibold border ${getConditionBadge(conditionOf(book))}`}>
                {status}
              </span>
              <span className="text-[var(--rs-text-xs)] text-[var(--rs-color-text-soft)]">
                {book.genre}
              </span>
            </div>

            <h3 
              onClick={() => onOpenBook(book)}
              className="text-[var(--rs-text-base)] font-bold text-[var(--rs-color-text)] font-display hover:text-[var(--rs-color-primary)] cursor-pointer truncate"
            >
              {book.title}
            </h3>

            <p className="text-[var(--rs-text-xs)] text-[var(--rs-color-text-soft)]">
              by <span className="font-medium text-[var(--rs-color-text)]">{book.author}</span>
            </p>

            {book.publisher && (
              <p className="text-[11px] text-[var(--rs-color-text-muted)]">
                Publisher: {book.publisher}
              </p>
            )}
          </div>
        </div>

        {/* Pricing and Action Buttons */}
        <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-[var(--rs-color-border)] gap-3 shrink-0">
          <div className="text-left sm:text-right">
            <span className="text-lg sm:text-xl font-bold font-display text-[var(--rs-color-text)]">
              {priceLabel}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleWishlist(book)}
              className={`p-2 rounded border ${isWishlisted
                ? 'bg-[var(--rs-color-error)] text-white border-[var(--rs-color-error)]'
                : 'border-[var(--rs-color-border)] hover:bg-[var(--rs-color-surface-soft)] text-[var(--rs-color-text-muted)]'
              }`}
              title={isWishlisted ? "Remove from Saved" : "Save Book"}
              aria-label={`Save ${book.title}`} aria-pressed={isWishlisted}
            >
              <HeartIcon size={15} filled={isWishlisted} />
            </button>

            <button
              type="button"
              onClick={add}
              className={`px-3 py-2 rounded text-[var(--rs-text-xs)] font-semibold flex items-center gap-1.5 transition-colors ${
                isInCart && !viewOnly
                  ? 'bg-[var(--rs-color-success)] text-white'
                  : 'bg-[var(--rs-color-primary)] hover:bg-[var(--rs-color-primary-hover)] text-white'
              }`}
            >
              {!viewOnly && <ShoppingBagIcon size={14} />}
              <span>{viewOnly ? 'View' : isInCart ? 'In Cart' : 'Add to Cart'}</span>
            </button>
          </div>
        </div>

      </div>
    );
  }

  // Grid View Layout (Standard Bookstore Product Card)
  return (
    <div ref={revealOnce} {...tilt} className="book-card book-tile group relative bg-[var(--rs-color-surface)] border border-[var(--rs-color-border)] rounded-[var(--rs-border-radius-lg)] hover:border-[var(--rs-color-primary)] p-3.5 flex flex-col justify-between overflow-hidden transition-colors">
      
      {/* Book Cover Frame (Fixed proportions, never stretched) */}
      <div className="relative mb-3">
        <div 
          onClick={() => onOpenBook(book)}
          className="relative w-full h-56 sm:h-64 rounded bg-[var(--rs-color-surface-soft)] cursor-pointer overflow-hidden border border-[var(--rs-color-border)] flex items-center justify-center"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpenBook(book); } }}
        >
          <BookCover book={book} />

          {!detailPreview && (
          <div className="absolute top-2 left-2 z-10 pointer-events-none">
            <span className={`text-[9px] px-2 py-0.5 rounded font-semibold border ${getConditionBadge(conditionOf(book))}`}>
              {status}
            </span>
          </div>
          )}
        </div>

        {/* Wishlist Button floating top-right */}
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onToggleWishlist(book); }}
          className={`absolute top-2 right-2 p-1.5 rounded border z-20 transition-colors ${
            isWishlisted
              ? 'bg-[var(--rs-color-error)] text-white border-[var(--rs-color-error)]'
              : 'bg-[var(--rs-color-surface)]/90 text-[var(--rs-color-text-muted)] hover:text-[var(--rs-color-error)] border-[var(--rs-color-border)]'
          }`}
          title={isWishlisted ? "Remove from Saved" : "Save Book"}
          aria-label={`Save ${book.title}`} aria-pressed={isWishlisted}
        >
          <HeartIcon size={13} filled={isWishlisted} />
        </button>
      </div>

      {/* Book Metadata & Title */}
      <div className="space-y-1.5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--rs-color-primary)] block mb-0.5">
            {book.genre}
          </span>
          <h3 
            onClick={() => onOpenBook(book)}
            className="font-display font-bold text-[var(--rs-text-sm)] text-[var(--rs-color-text)] line-clamp-2 leading-snug hover:text-[var(--rs-color-primary)] cursor-pointer"
            title={book.title}
          >
            {book.title}
          </h3>
          <p className="text-[var(--rs-text-xs)] text-[var(--rs-color-text-muted)] truncate mt-0.5">
            by {book.author}
          </p>
        </div>

        {/* Price & Add to Cart action */}
        <div className="pt-2 border-t border-[var(--rs-color-border)] flex items-center justify-between gap-2 mt-2">
          <div>
            <span className="text-base sm:text-lg font-bold font-display text-[var(--rs-color-text)]">
              {priceLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={add}
            className={`px-3 py-1.5 rounded text-[var(--rs-text-xs)] font-semibold flex items-center gap-1 transition-colors ${
              isInCart && !viewOnly
                ? 'bg-[var(--rs-color-success)] text-white'
                : 'bg-[var(--rs-color-primary)] hover:bg-[var(--rs-color-primary-hover)] text-white'
            }`}
          >
            {!viewOnly && <ShoppingBagIcon size={13} />}
            <span>{viewOnly ? 'View' : isInCart ? 'In Cart' : 'Add'}</span>
          </button>
        </div>
      </div>

    </div>
  );
}
export default memo(BookCard);
