import React from 'react';
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlistItems,
  onRemoveWishlist,
  onMoveToCart
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end animate-fade-in">
      <div 
        className="w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col justify-between border-l border-stone-200 dark:border-slate-800 animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-stone-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-500 fill-current" />
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
              Saved Books Shelf
            </h2>
            <span className="text-xs bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 font-bold px-2 py-0.5 rounded-full">
              {wishlistItems.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-stone-400 hover:text-stone-700 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-5 space-y-4 flex-1">
          {wishlistItems.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-400 flex items-center justify-center mx-auto">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                Your saved shelf is empty
              </h3>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                Tap the heart on any book while browsing to save it to your personal reading wishlist!
              </p>
            </div>
          ) : (
            wishlistItems.map((book) => (
              <div
                key={book.id}
                className="flex items-center gap-3 p-3 rounded-2xl bg-stone-50 dark:bg-slate-800/60 border border-stone-200 dark:border-slate-700/80"
              >
                {/* Book Spine Mini */}
                <div className={`w-14 h-20 rounded-lg bg-gradient-to-br ${book.cover.bgGradient || 'from-amber-600 to-stone-900'} p-1.5 text-white flex flex-col justify-between shrink-0 shadow-sm relative overflow-hidden`}>
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-black/40 pointer-events-none" />
                  <span className="text-[7px] uppercase font-bold text-amber-200">{book.genre}</span>
                  <p className="font-display font-bold text-[9px] text-white line-clamp-2 leading-tight">{book.title}</p>
                  <span className="text-[7px] text-stone-300">{book.condition}</span>
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                    {book.title}
                  </h4>
                  <p className="text-[11px] text-stone-500 dark:text-slate-400 truncate">
                    by {book.author}
                  </p>
                  <div className="flex items-baseline gap-1.5 mt-0.5">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      ${book.price.toFixed(2)}
                    </span>
                    <span className="text-[10px] text-stone-400 line-through">
                      ${book.originalPrice.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-2 pt-2 border-t border-stone-200 dark:border-slate-700">
                    <button
                      onClick={() => onMoveToCart(book)}
                      className="flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Move to Cart</span>
                    </button>

                    <button
                      onClick={() => onRemoveWishlist(book.id)}
                      className="p-1.5 text-stone-400 hover:text-rose-500 rounded-lg transition-colors"
                      title="Remove from saved"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {wishlistItems.length > 0 && (
          <div className="p-4 border-t border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900/90 text-center">
            <button
              onClick={onClose}
              className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline"
            >
              Continue Browsing Books
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
