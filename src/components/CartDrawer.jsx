import React, { useState } from 'react';
import BookCover from './BookCover';
import { 
  CloseIcon, 
  TrashIcon, 
  ShoppingBagIcon, 
  ArrowRightIcon, 
  CheckCircleIcon,
} from './icons';
import { formatPrice, FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from '../utils/currency';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems = [],
  onRemoveItem,
  onProceedToCheckout
}) {
  const [removingId, setRemovingId] = useState(null);

  if (!isOpen) return null;

  const hasUnavailable = cartItems.some(
    (item) => item.available === false || !(item.retailPrice || item.price)
  );
  const subtotal = cartItems.reduce((acc, item) => acc + (item.retailPrice || item.price || 0), 0);
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || cartItems.length === 0;
  const shippingFee = isFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const amountNeededForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const finalTotal = subtotal + shippingFee;

  const handleRemove = (id) => {
    setRemovingId(id);
    setTimeout(() => {
      setRemovingId(null);
      onRemoveItem(id);
    }, 180);
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-hidden bg-black/60 flex justify-end"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div 
        className="w-full max-w-md bg-white dark:bg-[#131E32] h-full flex flex-col justify-between border-l border-[#E2E8F0] dark:border-[#1E293B]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Cart Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120] shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBagIcon size={18} className="text-[#0F3A5D] dark:text-[#38BDF8]" />
            <h2 id="cart-drawer-title" className="font-display font-bold text-base text-[#0F172A] dark:text-[#F8FAFC]">
              Shopping Cart
            </h2>
            <span className="text-xs bg-[#0F3A5D] text-white font-bold px-2 py-0.5 rounded">
              {cartItems.reduce((acc, i) => acc + (i.quantity || 1), 0)}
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

        {/* Free Shipping Meter */}
        <div className="bg-[#F8FAFC] dark:bg-[#0B1120] px-4 py-2.5 border-b border-[#E2E8F0] dark:border-[#1E293B]">
          <div className="flex items-center justify-between text-xs font-semibold text-[#475569] dark:text-[#CBD5E1] mb-1">
            {isFreeShipping && cartItems.length > 0 ? (
              <span className="text-emerald-700 dark:text-emerald-400">Complimentary Courier Delivery Included</span>
            ) : (
              <span>Add {formatPrice(amountNeededForFreeShipping)} more for free courier delivery</span>
            )}
            <span className="text-[11px] text-[#64748B]">{formatPrice(subtotal)} / {formatPrice(FREE_SHIPPING_THRESHOLD)}</span>
          </div>
          <div className="w-full h-1.5 rounded bg-[#E2E8F0] dark:bg-[#1E293B] overflow-hidden">
            <div 
              className="h-full bg-[#0F3A5D] dark:bg-[#38BDF8] rounded transition-all"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="overflow-y-auto p-4 space-y-3 flex-1">
          {cartItems.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-12 h-12 rounded bg-[#F8FAFC] dark:bg-[#0B1120] text-[#94A3B8] flex items-center justify-center mx-auto">
                <ShoppingBagIcon size={22} />
              </div>
              <h3 className="font-display font-bold text-base text-[#0F172A] dark:text-[#F8FAFC]">
                Your cart is currently empty
              </h3>
              <p className="text-xs text-[#64748B] max-w-xs mx-auto">
                Explore our collection of authentic, verified books to add volumes to your shelf.
              </p>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded bg-[#0F3A5D] hover:bg-[#0A2840] dark:bg-[#38BDF8] dark:hover:bg-[#0284C7] text-white dark:text-[#0F172A] font-semibold text-xs transition-colors"
              >
                Browse Books
              </button>
            </div>
          ) : (
            cartItems.map((item) => {
              const itemPrice = item.retailPrice || item.price;
              const isUnavailable = item.available === false || !itemPrice;
              const isRemoving = removingId === item.id;

              return (
                <div 
                  key={item.id}
                  className={`flex items-start gap-3 p-3 rounded bg-[#F8FAFC] dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B] transition-all duration-200 motion-reduce:transition-none ${
                    isRemoving ? 'opacity-0 translate-x-4' : 'opacity-100 translate-x-0'
                  }`}
                >
                  <div className="w-12 h-16 rounded bg-[#E2E8F0] dark:bg-[#1E293B] shrink-0 overflow-hidden flex items-center justify-center">
                    <BookCover book={item} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="font-display font-bold text-xs text-[#0F172A] dark:text-[#F8FAFC] truncate">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-[#64748B] truncate">
                      by {item.author}
                    </p>
                    <p className="text-[11px] text-[#475569] dark:text-[#94A3B8] mt-0.5 truncate">
                      {item.condition ? `Condition: ${item.condition.replace('_', ' ')}` : 'Pre-owned copy'}
                      {item.sellerName ? ` · Seller: ${item.sellerName}` : ''}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        {itemPrice ? formatPrice(itemPrice) : 'Price unavailable'}
                      </span>
                      {isUnavailable && (
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-900">
                          Unavailable
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#E2E8F0] dark:border-[#1E293B]">
                      <span className="text-[11px] font-medium text-[#64748B]">
                        Qty: 1 (Unique copy)
                      </span>

                      <button
                        onClick={() => handleRemove(item.id)}
                        className="text-[#94A3B8] hover:text-red-700 p-1 transition-colors flex items-center gap-1 text-[11px]"
                        title="Remove item"
                        aria-label={`Remove ${item.title}`}
                      >
                        <TrashIcon size={13} />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Cart Footer Summary */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-[#E2E8F0] dark:border-[#1E293B] space-y-3 bg-[#F8FAFC] dark:bg-[#0B1120] shrink-0">
            <div className="space-y-1 text-xs text-[#475569] dark:text-[#CBD5E1]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{formatPrice(subtotal)}</span>
              </div>

              <div className="flex justify-between">
                <span>Courier Delivery</span>
                <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {shippingFee === 0 ? <strong className="text-emerald-700 dark:text-emerald-400">Included</strong> : formatPrice(shippingFee)}
                </span>
              </div>

              <div className="flex justify-between text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC] pt-2 border-t border-[#E2E8F0] dark:border-[#1E293B]">
                <span>Settlement Total</span>
                <span>{formatPrice(finalTotal)}</span>
              </div>
            </div>

            {hasUnavailable && (
              <p className="text-[11px] text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded px-2.5 py-1.5">
                Remove unavailable items before proceeding to checkout.
              </p>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="w-1/3 py-2.5 px-3 rounded border border-[#E2E8F0] dark:border-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] hover:bg-white dark:hover:bg-[#131E32] font-semibold text-xs transition-colors"
              >
                Continue Shopping
              </button>
              <button
                type="button"
                disabled={hasUnavailable}
                onClick={() => onProceedToCheckout({ subtotal, shippingFee, finalTotal, cartItems })}
                className="flex-1 py-2.5 px-4 rounded bg-[#0F3A5D] hover:bg-[#0A2840] disabled:opacity-50 disabled:cursor-not-allowed dark:bg-[#38BDF8] dark:hover:bg-[#0284C7] text-white dark:text-[#0F172A] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <span>Proceed to Checkout</span>
                <ArrowRightIcon size={14} />
              </button>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#64748B]">
              <CheckCircleIcon size={13} className="text-emerald-700 dark:text-emerald-400" />
              <span>Escrow protected with 48-hour inspection guarantee</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
