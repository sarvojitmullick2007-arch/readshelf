import React from 'react';
import BookCard from './BookCard';
import { BookXIcon, PlusCircleIcon, RotateCcwIcon } from './icons';

export default function BookGrid({
  books,
  onOpenBook,
  onAddToCart,
  cartItems,
  onToggleWishlist,
  wishlistItems,
  viewMode,
  onResetFilters,
  onOpenSellModal,
  isLoading = false
}) {
  const isBookInCart = (bookId) => {
    return cartItems.some(item => item.id === bookId);
  };

  const isBookInWishlist = (bookId) => {
    return wishlistItems.some(item => item.id === bookId);
  };

  // Skeleton Loader for Asynchronous Content (Strict Rule 21)
  if (isLoading) {
    return (
      <div id="books" className="scroll-mt-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="bg-[#faf8f5] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d] rounded-lg p-4 space-y-4 animate-pulse"
            >
              <div className="w-full h-64 bg-[#ede8dd] dark:bg-[#20252c] rounded" />
              <div className="space-y-2">
                <div className="w-20 h-4 bg-[#ede8dd] dark:bg-[#20252c] rounded" />
                <div className="w-3/4 h-5 bg-[#ede8dd] dark:bg-[#20252c] rounded" />
                <div className="w-1/2 h-3 bg-[#ede8dd] dark:bg-[#20252c] rounded" />
              </div>
              <div className="pt-2 flex justify-between items-center border-t border-[#ded7c8] dark:border-[#2c333d]">
                <div className="w-16 h-5 bg-[#ede8dd] dark:bg-[#20252c] rounded" />
                <div className="w-20 h-7 bg-[#ede8dd] dark:bg-[#20252c] rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Meaningful Empty State
  if (books.length === 0) {
    return (
      <div className="bg-[#faf8f5] dark:bg-[#181b20] rounded-lg border border-[#ded7c8] dark:border-[#2c333d] p-10 text-center max-w-lg mx-auto my-8">
        <div className="w-12 h-12 rounded bg-[#ede8dd] dark:bg-[#20252c] text-[#b45309] flex items-center justify-center mx-auto mb-3">
          <BookXIcon size={24} />
        </div>
        <h3 className="font-display font-bold text-lg text-[#1c1917] dark:text-[#f4f2ed] mb-1">
          No catalog books matched your criteria
        </h3>
        <p className="text-xs text-stone-500 mb-5 leading-relaxed">
          Try clearing search keywords, selecting another genre from the index, or widening the price filter.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-semibold bg-[#ede8dd] hover:bg-[#ded7c8] dark:bg-[#20252c] dark:hover:bg-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] border border-[#ded7c8] dark:border-[#2c333d]"
          >
            <RotateCcwIcon size={13} />
            <span>Clear Filters</span>
          </button>

          <button
            onClick={onOpenSellModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-semibold bg-[#b45309] hover:bg-[#92400e] text-[#faf8f5]"
          >
            <PlusCircleIcon size={13} />
            <span>List This Book First</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="books" className="scroll-mt-24">
      {viewMode === 'grid' ? (
        /* 2-col on sm/md, 4-col on lg/xl (Avoids 3 feature cards in a row - Rule 6) */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onOpenBook={onOpenBook}
              onAddToCart={onAddToCart}
              isInCart={isBookInCart(book.id)}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={isBookInWishlist(book.id)}
              viewMode="grid"
            />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onOpenBook={onOpenBook}
              onAddToCart={onAddToCart}
              isInCart={isBookInCart(book.id)}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={isBookInWishlist(book.id)}
              viewMode="list"
            />
          ))}
        </div>
      )}
    </div>
  );
}
