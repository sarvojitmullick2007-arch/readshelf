import React, { useState } from 'react';
import { 
  CloseIcon, 
  TrashIcon, 
  ShoppingBagIcon, 
  ArrowRightIcon, 
  ShieldCheckIcon, 
  TagIcon, 
  PlusIcon, 
  MinusIcon 
} from './icons';
import { formatPrice, FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from '../utils/currency';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) {
  const [promoCode, setPromoCode] = useState('');
  const [discountRate, setDiscountRate] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const retailTotal = cartItems.reduce((acc, item) => acc + (item.originalPrice * item.quantity), 0);
  const totalSavings = Math.max(0, retailTotal - subtotal);
  
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || cartItems.length === 0;
  const shippingFee = isFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const amountNeededForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const discountAmount = subtotal * discountRate;
  const finalTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const clean = promoCode.trim().toUpperCase();
    if (clean === 'READ10' || clean === 'READSHELF10') {
      setDiscountRate(0.1);
      setPromoSuccess('10% community discount applied.');
      setPromoError('');
    } else {
      setPromoError('Invalid promotion code. Try "READ10" for 10% off.');
      setPromoSuccess('');
    }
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
        className="w-full max-w-md bg-[#faf8f5] dark:bg-[#15181d] h-full flex flex-col justify-between border-l border-[#ded7c8] dark:border-[#2c333d]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Cart Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#ded7c8] dark:border-[#2c333d] bg-[#f4f0e8] dark:bg-[#181b20] shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBagIcon size={18} className="text-[#b45309]" />
            <h2 id="cart-drawer-title" className="font-display font-bold text-base text-[#1c1917] dark:text-[#f4f2ed]">
              Community Cart
            </h2>
            <span className="text-xs bg-[#ede8dd] dark:bg-[#20252c] text-[#78350f] dark:text-[#fde68a] font-bold px-2 py-0.2 rounded border border-[#ded7c8] dark:border-[#2c333d]">
              {cartItems.reduce((acc, i) => acc + i.quantity, 0)}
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

        {/* Free Shipping Meter */}
        <div className="bg-[#f5f2eb] dark:bg-[#181b20] px-4 py-2.5 border-b border-[#ded7c8] dark:border-[#2c333d]">
          <div className="flex items-center justify-between text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
            {isFreeShipping && cartItems.length > 0 ? (
              <span className="text-emerald-800 dark:text-emerald-400">Standard Delivery Shipping: Included</span>
            ) : (
              <span>Add {formatPrice(amountNeededForFreeShipping)} more for complimentary shipping</span>
            )}
            <span className="text-[11px] text-stone-500">{formatPrice(subtotal)} / {formatPrice(FREE_SHIPPING_THRESHOLD)}</span>
          </div>
          <div className="w-full h-1.5 rounded-sm bg-[#ede8dd] dark:bg-[#20252c] overflow-hidden">
            <div 
              className="h-full bg-[#b45309] rounded-sm transition-all"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="overflow-y-auto p-4 space-y-3 flex-1">
          {cartItems.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-12 h-12 rounded bg-[#ede8dd] dark:bg-[#20252c] text-stone-400 flex items-center justify-center mx-auto">
                <ShoppingBagIcon size={22} />
              </div>
              <h3 className="font-display font-bold text-base text-[#1c1917] dark:text-[#f4f2ed]">
                Your cart is currently empty
              </h3>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                Browse our verified community shelf to discover sustainable pre-loved volumes.
              </p>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded bg-[#b45309] hover:bg-[#92400e] text-[#faf8f5] font-semibold text-xs"
              >
                Browse Catalog
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div 
                key={item.id}
                className="flex items-center gap-3 p-3 rounded bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d]"
              >
                {/* Mini Book Cover */}
                <div className={`w-12 h-18 rounded ${item.cover?.bgColor || 'bg-[#78350f]'} shrink-0 border border-[#ded7c8] dark:border-[#2c333d] overflow-hidden flex flex-col justify-between`}>
                  {item.coverImage || item.isbn ? (
                    <img 
                      src={item.coverImage || `https://covers.openlibrary.org/b/isbn/${item.isbn.replace(/[^0-9]/g, '')}-M.jpg`}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  ) : (
                    <div className="p-1 text-[#faf8f5]">
                      <span className="text-[7px] uppercase font-bold text-amber-200">{item.genre}</span>
                      <p className="font-display font-bold text-[8px] text-white line-clamp-2 leading-tight">{item.title}</p>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-display font-bold text-xs text-[#1c1917] dark:text-[#f4f2ed] truncate">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-stone-500 truncate">
                    by {item.author}
                  </p>
                  <div className="flex items-baseline gap-1.5 mt-0.5">
                    <span className="text-xs font-bold text-[#1c1917] dark:text-[#f4f2ed]">
                      {formatPrice(item.price)}
                    </span>
                    <span className="text-[10px] text-stone-400 line-through">
                      {formatPrice(item.originalPrice)}
                    </span>
                  </div>

                  {/* Quantity and Remove */}
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#ded7c8] dark:border-[#2c333d]">
                    <div className="flex items-center border border-[#ded7c8] dark:border-[#2c333d] rounded bg-[#faf8f5] dark:bg-[#15181d]">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="p-1 text-stone-500 hover:text-stone-900 dark:hover:text-white"
                        title="Decrease quantity"
                      >
                        <MinusIcon size={12} />
                      </button>
                      <span className="px-2 text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-1 text-stone-500 hover:text-stone-900 dark:hover:text-white"
                        title="Increase quantity"
                      >
                        <PlusIcon size={12} />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-stone-400 hover:text-red-700 p-1"
                      title="Remove item"
                    >
                      <TrashIcon size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Footer Summary & Checkout */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-[#ded7c8] dark:border-[#2c333d] space-y-3 bg-[#f4f0e8] dark:bg-[#181b20] shrink-0">
            
            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} className="space-y-1">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <TagIcon size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promotion code (e.g. READ10)"
                    className="w-full pl-7 pr-3 py-1.5 text-xs bg-[#faf8f5] dark:bg-[#15181d] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] uppercase placeholder:normal-case focus:outline-none focus:border-[#b45309]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3 py-1.5 text-xs font-semibold bg-[#1c1917] hover:bg-[#2c2724] text-[#faf8f5] dark:bg-[#20252c] rounded"
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-[11px] text-red-600 font-medium">{promoError}</p>}
              {promoSuccess && <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">{promoSuccess}</p>}
            </form>

            {/* Calculations Breakdown */}
            <div className="space-y-1 text-xs text-stone-600 dark:text-stone-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-[#1c1917] dark:text-[#f4f2ed]">{formatPrice(subtotal)}</span>
              </div>

              {discountRate > 0 && (
                <div className="flex justify-between text-emerald-800 dark:text-emerald-400 font-semibold">
                  <span>Community Promo (10%)</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Estimated Shipping</span>
                <span className="font-semibold text-[#1c1917] dark:text-[#f4f2ed]">
                  {shippingFee === 0 ? <strong className="text-emerald-800 dark:text-emerald-400">Included</strong> : formatPrice(shippingFee)}
                </span>
              </div>

              {totalSavings > 0 && (
                <div className="flex justify-between text-[11px] text-[#b45309] font-medium">
                  <span>Circulation Savings:</span>
                  <span>{formatPrice(totalSavings)}</span>
                </div>
              )}

              <div className="flex justify-between text-sm font-bold text-[#1c1917] dark:text-[#f4f2ed] pt-2 border-t border-[#ded7c8] dark:border-[#2c333d]">
                <span>Settlement Total</span>
                <span>{formatPrice(finalTotal)}</span>
              </div>
            </div>

            {/* Checkout CTA */}
            <button
              onClick={() => onProceedToCheckout({ subtotal, discountAmount, shippingFee, finalTotal, cartItems })}
              className="w-full py-2.5 px-4 rounded bg-[#b45309] hover:bg-[#92400e] text-[#faf8f5] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRightIcon size={14} />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500">
              <ShieldCheckIcon size={13} className="text-emerald-700 dark:text-emerald-400" />
              <span>Escrow protected with 48-hour inspection guarantee</span>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
