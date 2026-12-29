import BookCover from './BookCover';
import React from 'react';
import { CloseIcon, HeartIcon, ShoppingBagIcon, TrashIcon } from './icons';
import { formatPrice } from '../utils/currency';

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlistItems = [],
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
        className="w-full max-w-md bg-white dark:bg-[#131E32] h-full flex flex-col justify-between border-l border-[#E2E8F0] dark:border-[#1E293B]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120] shrink-0">
          <div className="flex items-center gap-2">
            <HeartIcon size={18} filled={true} className="text-[#C2410C]" />
            <h2 id="wishlist-drawer-title" className="font-display font-bold text-base text-[#0F172A] dark:text-[#F8FAFC]">
              Saved Volumes
            </h2>
            <span className="text-xs bg-[#C2410C] text-white font-bold px-2 py-0.5 rounded">
              {wishlistItems.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-[#E2E8F0] dark:hover:bg-[#1E293B] text-[#64748B] hover:text-[#0F172A] dark:hover:text-white transition-colors"
            aria-label="Close dialog"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-4 space-y-3 flex-1">
          {wishlistItems.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-12 h-12 rounded bg-[#F8FAFC] dark:bg-[#0B1120] text-[#C2410C] flex items-center justify-center mx-auto">
                <HeartIcon size={22} />
              </div>
              <h3 className="font-display font-bold text-base text-[#0F172A] dark:text-[#F8FAFC]">
                Your wishlist is empty
              </h3>
              <p className="text-xs text-[#64748B] max-w-xs mx-auto">
                Select the bookmark heart on any book listing to monitor price changes and save for later.
              </p>
            </div>
          ) : (
            wishlistItems.map((book) => {
              const bookPrice = book.retailPrice || book.price;

              return (
                <div
                  key={book.id}
                  className="flex items-center gap-3 p-3 rounded bg-[#F8FAFC] dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B]"
                >
                  <div className="w-12 h-16 rounded bg-[#E2E8F0] dark:bg-[#1E293B] shrink-0 overflow-hidden flex items-center justify-center">
                    <BookCover book={book} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="font-display font-bold text-xs text-[#0F172A] dark:text-[#F8FAFC] truncate">
                      {book.title}
                    </h4>
                    <p className="text-[11px] text-[#64748B] truncate">
                      by {book.author}
                    </p>
                    <div className="mt-0.5">
                      <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        {formatPrice(bookPrice)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-2 pt-2 border-t border-[#E2E8F0] dark:border-[#1E293B]">
                      <button
                        type="button"
                        onClick={() => onMoveToCart(book)}
                        className="flex-1 py-1.5 px-3 rounded text-xs font-semibold bg-[#0F3A5D] hover:bg-[#0A2840] dark:bg-[#38BDF8] dark:hover:bg-[#0284C7] text-white dark:text-[#0F172A] flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <ShoppingBagIcon size={13} />
                        <span>Move to Cart</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemoveWishlist(book.id)}
                        className="p-1 text-[#94A3B8] hover:text-red-700 transition-colors"
                        title="Remove from wishlist"
                      >
                        <TrashIcon size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {wishlistItems.length > 0 && (
          <div className="p-3 border-t border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120] text-center">
            <button
              onClick={onClose}
              className="text-xs font-semibold text-[#0F3A5D] dark:text-[#38BDF8] hover:underline"
            >
              Continue Browsing
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
