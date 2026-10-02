import React from 'react';
import BookCard from './BookCard';
import { BookX, PlusCircle, RotateCcw } from 'lucide-react';

export default function BookGrid({
  books,
  onOpenBook,
  onAddToCart,
  cartItems,
  onToggleWishlist,
  wishlistItems,
  viewMode,
  onResetFilters,
  onOpenSellModal
}) {
  // Helper to test if book is in cart
  const isBookInCart = (bookId) => {
    return cartItems.some(item => item.id === bookId);
  };

  // Helper to test if book is in wishlist
  const isBookInWishlist = (bookId) => {
    return wishlistItems.some(item => item.id === bookId);
  };

  if (books.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-stone-300 dark:border-slate-800 p-12 text-center max-w-xl mx-auto my-8">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto mb-4">
          <BookX className="w-8 h-8" />
        </div>
        <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">
          No books matched your criteria
        </h3>
        <p className="text-sm text-stone-500 dark:text-slate-400 mb-6">
          Try adjusting your search terms, changing the genre filter, or widening the price range.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-stone-100 hover:bg-stone-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset All Filters</span>
          </button>

          <button
            onClick={onOpenSellModal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-amber-600 hover:bg-amber-700 text-white transition-all shadow-sm"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Sell This Book First</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="books" className="scroll-mt-24">
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
        <div className="space-y-4">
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
