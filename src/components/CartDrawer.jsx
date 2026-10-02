import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Tag, Plus, Minus } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) {
  const [promoCode, setPromoCode] = useState('');
  const [discountRate, setDiscountRate] = useState(0); // 0.1 for 10%
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  if (!isOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 25.00;

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const retailTotal = cartItems.reduce((acc, item) => acc + (item.originalPrice * item.quantity), 0);
  const totalSavings = Math.max(0, retailTotal - subtotal);
  
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || cartItems.length === 0;
  const shippingFee = isFreeShipping ? 0 : 2.99;
  const amountNeededForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const discountAmount = subtotal * discountRate;
  const finalTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const clean = promoCode.trim().toUpperCase();
    if (clean === 'READ10' || clean === 'READSHELF10') {
      setDiscountRate(0.1);
      setPromoSuccess('10% community discount applied!');
      setPromoError('');
    } else {
      setPromoError('Invalid code. Try "READ10" for 10% off!');
      setPromoSuccess('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end animate-fade-in">
      <div 
        className="w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col justify-between border-l border-stone-200 dark:border-slate-800 animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Cart Header */}
        <div className="flex items-center justify-between p-5 border-b border-stone-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
              Your Book Cart
            </h2>
            <span className="text-xs bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 font-bold px-2 py-0.5 rounded-full">
              {cartItems.reduce((acc, i) => acc + i.quantity, 0)}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-stone-400 hover:text-stone-700 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Meter */}
        <div className="bg-amber-50 dark:bg-amber-950/40 px-5 py-3 border-b border-amber-200/60 dark:border-amber-900/40">
          <div className="flex items-center justify-between text-xs font-semibold text-amber-900 dark:text-amber-200 mb-1.5">
            {isFreeShipping && cartItems.length > 0 ? (
              <span>🎉 Congratulations! You unlocked <strong>FREE Shipping</strong></span>
            ) : (
              <span>Add <strong>${amountNeededForFreeShipping.toFixed(2)}</strong> more for <strong>FREE Shipping</strong></span>
            )}
            <span>${subtotal.toFixed(2)} / ${FREE_SHIPPING_THRESHOLD}</span>
          </div>
          <div className="w-full h-2 rounded-full bg-amber-200 dark:bg-amber-900/60 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-amber-500 to-amber-600 rounded-full transition-all duration-300"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="overflow-y-auto p-5 space-y-4 flex-1">
          {cartItems.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-stone-100 dark:bg-slate-800 text-stone-400 flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                Your cart is empty
              </h3>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                Browse our community shelf and discover pre-loved books at up to 70% off retail!
              </p>
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs transition-all shadow-sm"
              >
                Browse Books Now
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div 
                key={item.id}
                className="flex items-center gap-3 p-3 rounded-2xl bg-stone-50 dark:bg-slate-800/60 border border-stone-200 dark:border-slate-700/80"
              >
                {/* Mini Book Spine/Cover */}
                <div className={`w-14 h-20 rounded-lg bg-gradient-to-br ${item.cover.bgGradient || 'from-amber-600 to-stone-900'} p-1.5 text-white flex flex-col justify-between shrink-0 shadow-sm relative overflow-hidden`}>
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-black/40 pointer-events-none" />
                  <span className="text-[7px] uppercase font-bold text-amber-200">{item.genre}</span>
                  <p className="font-display font-bold text-[9px] text-white line-clamp-2 leading-tight">{item.title}</p>
                  <span className="text-[7px] text-stone-300">{item.condition}</span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-stone-500 dark:text-slate-400 truncate">
                    by {item.author}
                  </p>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      ${item.price.toFixed(2)}
                    </span>
                    <span className="text-[10px] text-stone-400 line-through">
                      ${item.originalPrice.toFixed(2)}
                    </span>
                  </div>

                  {/* Quantity and Remove */}
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-stone-200 dark:border-slate-700">
                    <div className="flex items-center border border-stone-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-stone-100 dark:hover:bg-slate-700 text-stone-500 rounded-l-lg"
                        title="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-semibold text-slate-800 dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-stone-100 dark:hover:bg-slate-700 text-stone-500 rounded-r-lg"
                        title="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-stone-400 hover:text-rose-500 p-1 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Footer Summary & Checkout */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-stone-200 dark:border-slate-800 space-y-4 bg-stone-50 dark:bg-slate-900/90 shrink-0">
            
            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} className="space-y-1">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promo code (e.g. READ10)"
                    className="w-full pl-8 pr-3 py-1.5 text-xs bg-white dark:bg-slate-800 rounded-xl border border-stone-200 dark:border-slate-700 uppercase placeholder:normal-case focus:outline-none focus:border-amber-500"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3 py-1.5 text-xs font-semibold bg-stone-800 hover:bg-stone-900 text-white dark:bg-slate-700 dark:hover:bg-slate-600 rounded-xl transition-colors"
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-[11px] text-rose-500 font-medium">{promoError}</p>}
              {promoSuccess && <p className="text-[11px] text-emerald-600 font-medium">{promoSuccess}</p>}
            </form>

            {/* Calculations Breakdown */}
            <div className="space-y-1.5 text-xs text-stone-600 dark:text-slate-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-800 dark:text-white">${subtotal.toFixed(2)}</span>
              </div>

              {discountRate > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Community Promo (10%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Estimated Shipping</span>
                <span className="font-semibold">
                  {shippingFee === 0 ? <strong className="text-emerald-600">FREE</strong> : `$${shippingFee.toFixed(2)}`}
                </span>
              </div>

              {totalSavings > 0 && (
                <div className="flex justify-between text-[11px] text-amber-700 dark:text-amber-400">
                  <span>Total Saved vs New Bookstore:</span>
                  <span className="font-bold">${totalSavings.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-base font-bold text-slate-900 dark:text-white pt-2 border-t border-stone-200 dark:border-slate-800">
                <span>Total</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout CTA */}
            <button
              onClick={() => onProceedToCheckout({ subtotal, discountAmount, shippingFee, finalTotal, cartItems })}
              className="w-full py-3.5 px-4 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-lg shadow-amber-600/25 flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Encrypted checkout with buyer guarantee</span>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
