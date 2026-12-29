import { useLayoutEffect, useRef } from 'react';
import BookCard from './BookCard';
import { BookOpenIcon, RotateCcwIcon } from './icons';

export default function BookGrid({
  books = [],
  onOpenBook,
  onAddToCart,
  cartItems = [],
  onToggleWishlist,
  wishlistItems = [],
  viewMode = 'grid',
  onResetFilters,
  animateResults = false,
  isLoading = false
}) {
  const grid = useRef(null);
  const order = animateResults && books.map(book => book.id || book.slug).join('|');
  useLayoutEffect(() => {
    const node = grid.current;
    if (!animateResults || !node?.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animation = node.animate([{ opacity: .75, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], {
      duration: 175, easing: 'ease-out',
    });
    return () => animation.cancel();
  }, [order, viewMode, animateResults]);

  const isBookInCart = (bookId) => cartItems.some(item => item.id === bookId);
  const isBookInWishlist = (bookId) => wishlistItems.some(item => item.id === bookId);

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 book-loading">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <div key={n} className="bg-[var(--rs-color-surface)] border border-[var(--rs-color-border)] rounded-[var(--rs-border-radius-lg)] p-3.5 space-y-3">
            <div className="w-full h-56 sm:h-64 bg-[var(--rs-color-surface-soft)] rounded" />
            <div className="w-20 h-3 bg-[var(--rs-color-surface-soft)] rounded" />
            <div className="w-3/4 h-4 bg-[var(--rs-color-surface-soft)] rounded" />
            <div className="w-1/2 h-3 bg-[var(--rs-color-surface-soft)] rounded" />
            <div className="pt-2 flex justify-between items-center border-t border-[var(--rs-color-border)]">
              <div className="w-16 h-4 bg-[var(--rs-color-surface-soft)] rounded" />
              <div className="w-14 h-6 bg-[var(--rs-color-surface-soft)] rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="bg-[var(--rs-color-surface)] border border-[var(--rs-color-border)] rounded-[var(--rs-border-radius-lg)] p-10 text-center max-w-md mx-auto my-6">
        <div className="w-12 h-12 rounded bg-[var(--rs-color-surface-soft)] text-[var(--rs-color-primary)] flex items-center justify-center mx-auto mb-3">
          <BookOpenIcon size={24} />
        </div>
        <h3 className="font-display font-bold text-[var(--rs-text-base)] text-[var(--rs-color-text)] mb-1">
          No books matched your criteria
        </h3>
        <p className="text-[var(--rs-text-xs)] text-[var(--rs-color-text-soft)] mb-4">
          Try clearing search keywords or selecting another category from the index.
        </p>

        {onResetFilters && (
          <button
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-[var(--rs-text-xs)] font-semibold bg-[var(--rs-color-surface-soft)] hover:bg-[var(--rs-color-border-soft)] text-[var(--rs-color-text)] border border-[var(--rs-color-border)] transition-colors"
          >
            <RotateCcwIcon size={13} />
            <span>Clear Filters</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div ref={grid} className={viewMode === 'grid' ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4' : 'space-y-3'}>
      {books.map(book => (
        <BookCard
          key={book.id || book.slug}
          book={book}
          onOpenBook={onOpenBook}
          onAddToCart={onAddToCart}
          isInCart={isBookInCart(book.id)}
          onToggleWishlist={onToggleWishlist}
          isWishlisted={isBookInWishlist(book.id)}
          viewMode={viewMode}
        />
      ))}
    </div>
  );
}
