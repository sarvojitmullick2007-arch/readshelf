import React from 'react';
import { CloseIcon, HeartIcon, ShoppingBagIcon, TrashIcon } from './icons';
import { formatPrice } from '../utils/currency';

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlistItems,
  onRemoveWishlist,
  onMoveToCart
}) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 overflow-hidden bg-black/60 flex justify-end"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="wishlist-drawer-title"
    >
      <div 
        className="w-full max-w-md bg-[#faf8f5] dark:bg-[#15181d] h-full flex flex-col justify-between border-l border-[#ded7c8] dark:border-[#2c333d]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#ded7c8] dark:border-[#2c333d] bg-[#f4f0e8] dark:bg-[#181b20] shrink-0">
          <div className="flex items-center gap-2">
            <HeartIcon size={18} filled={true} className="text-[#991b1b]" />
            <h2 id="wishlist-drawer-title" className="font-display font-bold text-base text-[#1c1917] dark:text-[#f4f2ed]">
              Saved Volumes
            </h2>
            <span className="text-xs bg-[#ede8dd] dark:bg-[#20252c] text-[#78350f] font-bold px-2 py-0.2 rounded border border-[#ded7c8] dark:border-[#2c333d]">
              {wishlistItems.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded border border-transparent hover:border-[#ded7c8] dark:hover:border-[#2c333d] text-stone-500 hover:text-stone-900 dark:hover:text-white"
            aria-label="Close dialog"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-4 space-y-3 flex-1">
          {wishlistItems.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-12 h-12 rounded bg-[#ede8dd] dark:bg-[#20252c] text-[#991b1b] flex items-center justify-center mx-auto">
                <HeartIcon size={22} />
              </div>
              <h3 className="font-display font-bold text-base text-[#1c1917] dark:text-[#f4f2ed]">
                Your saved shelf is empty
              </h3>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                Select the bookmark heart on any book listing to monitor price changes and availability.
              </p>
            </div>
          ) : (
            wishlistItems.map((book) => (
              <div
                key={book.id}
                className="flex items-center gap-3 p-3 rounded bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d]"
              >
                {/* Book Cover Thumbnail */}
                <div className={`w-12 h-18 rounded ${book.cover?.bgColor || 'bg-[#78350f]'} shrink-0 border border-[#ded7c8] dark:border-[#2c333d] overflow-hidden flex flex-col justify-between`}>
                  {book.coverImage || book.isbn ? (
                    <img 
                      src={book.coverImage || `https://covers.openlibrary.org/b/isbn/${book.isbn.replace(/[^0-9]/g, '')}-M.jpg`}
                      alt={book.title}
                      className="w-full h-full object-cover"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  ) : (
                    <div className="p-1 text-[#faf8f5]">
                      <span className="text-[7px] uppercase font-bold text-amber-200">{book.genre}</span>
                      <p className="font-display font-bold text-[8px] text-white line-clamp-2 leading-tight">{book.title}</p>
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-display font-bold text-xs text-[#1c1917] dark:text-[#f4f2ed] truncate">
                    {book.title}
                  </h4>
                  <p className="text-[11px] text-stone-500 truncate">
                    by {book.author}
                  </p>
                  <div className="flex items-baseline gap-1.5 mt-0.5">
                    <span className="text-xs font-bold text-[#1c1917] dark:text-[#f4f2ed]">
                      {formatPrice(book.price)}
                    </span>
                    <span className="text-[10px] text-stone-400 line-through">
                      {formatPrice(book.originalPrice)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-2 pt-2 border-t border-[#ded7c8] dark:border-[#2c333d]">
                    <button
                      type="button"
                      onClick={() => onMoveToCart(book)}
                      className="flex-1 py-1.5 px-3 rounded text-xs font-semibold bg-[#b45309] hover:bg-[#92400e] text-[#faf8f5] flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBagIcon size={13} />
                      <span>Transfer to Cart</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onRemoveWishlist(book.id)}
                      className="p-1 text-stone-400 hover:text-red-700"
                      title="Remove from saved"
                    >
                      <TrashIcon size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {wishlistItems.length > 0 && (
          <div className="p-3 border-t border-[#ded7c8] dark:border-[#2c333d] bg-[#f4f0e8] dark:bg-[#181b20] text-center">
            <button
              onClick={onClose}
              className="text-xs font-semibold text-[#b45309] hover:underline"
            >
              Return to Catalog
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
