"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { 
  X, 
  Trash2, 
  ShoppingBag, 
  ArrowRight, 
  ShieldCheck, 
  Truck, 
  Store,
  Plus,
  Minus,
  CheckCircle2
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/formatters";

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, itemCount } = useCart();

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isCartOpen) {
        setIsCartOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300 animate-fade-in"
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md sm:max-w-lg bg-[var(--surface)] text-[var(--text-dark)] border-l border-[var(--border)] shadow-2xl flex flex-col justify-between transform transition-transform duration-300 ease-out animate-slide-left">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-[var(--border)] flex items-center justify-between bg-[var(--surface-muted)]">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 id="cart-drawer-title" className="text-lg font-bold font-display">
                  Shopping Cart
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  {itemCount} {itemCount === 1 ? "book" : "books"} across {cart.groupedBySeller.length} {cart.groupedBySeller.length === 1 ? "seller" : "sellers"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-xl text-[var(--text-muted)] hover:text-[var(--text-dark)] hover:bg-[var(--border)] transition-colors"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Cart Content */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
            {cart.items.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-[var(--surface-muted)] flex items-center justify-center text-[var(--text-muted)]">
                  <ShoppingBag className="w-8 h-8 opacity-60" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-[var(--text-dark)]">Your cart is empty</h3>
                  <p className="text-xs text-[var(--text-muted)] max-w-xs mx-auto">
                    Browse verified pre-owned and new books across India to fill your shelf.
                  </p>
                </div>
                <Link
                  href="/books"
                  onClick={() => setIsCartOpen(false)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-xs transition-colors"
                >
                  <span>Explore Book Catalog</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Sellers Packages List */}
                {cart.groupedBySeller.map((group, groupIdx) => (
                  <div 
                    key={group.sellerId} 
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] overflow-hidden shadow-xs"
                  >
                    {/* Seller Package Header */}
                    <div className="px-4 py-3 bg-[var(--surface-muted)] border-b border-[var(--border)] flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <Store className="w-4 h-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                        <span className="font-semibold text-[var(--text-dark)] truncate max-w-[200px]">
                          Package {groupIdx + 1}: {group.seller.displayName}
                        </span>
                      </div>
                      <span className="text-[var(--text-muted)] flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5" aria-hidden="true" />
                        {group.seller.shipFromCity}, {group.seller.shipFromState}
                      </span>
                    </div>

                    {/* Items from this Seller */}
                    <div className="divide-y divide-[var(--border)]">
                      {group.items.map((item) => (
                        <div key={item.listingId} className="p-4 flex gap-3.5">
                          {/* Book Thumbnail */}
                          <div className={`w-16 h-22 shrink-0 rounded-lg shadow-xs bg-gradient-to-tr ${item.book.coverGradient || "from-amber-700 to-stone-900"} flex flex-col justify-between p-2 text-white overflow-hidden`}>
                            <div className="text-[8px] font-bold uppercase tracking-wider opacity-80 truncate">
                              {item.book.categoryName}
                            </div>
                            <div className="text-[10px] font-extrabold line-clamp-2 leading-tight">
                              {item.book.title}
                            </div>
                          </div>

                          {/* Details */}
                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <h4 className="text-sm font-bold text-[var(--text-dark)] leading-snug line-clamp-1">
                                  {item.book.title}
                                </h4>
                                <button
                                  type="button"
                                  onClick={() => removeFromCart(item.listingId)}
                                  className="text-[var(--text-muted)] hover:text-rose-500 p-1 transition-colors"
                                  title="Remove item"
                                  aria-label={`Remove ${item.book.title} from cart`}
                                >
                                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                                </button>
                              </div>
                              <p className="text-xs text-[var(--text-muted)] truncate">
                                By {item.book.authors}
                              </p>

                              {/* Condition Badge */}
                              <div className="mt-1 flex items-center gap-2">
                                <span className="inline-flex px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                                  {item.listing.condition.replace("_", " ")}
                                </span>
                                {item.listing.conditionNotes && (
                                  <span className="text-[11px] text-[var(--text-muted)] truncate max-w-[170px]" title={item.listing.conditionNotes}>
                                    {item.listing.conditionNotes}
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Price & Quantity Selector */}
                            <div className="flex items-center justify-between pt-2">
                              <div className="flex items-baseline gap-1.5">
                                <span className="text-sm font-extrabold text-[var(--text-dark)]">
                                  {formatINR(item.listing.pricePaise)}
                                </span>
                                {item.listing.mrpPaise && item.listing.mrpPaise > item.listing.pricePaise && (
                                  <span className="text-[11px] text-[var(--text-muted)] line-through">
                                    {formatINR(item.listing.mrpPaise)}
                                  </span>
                                )}
                              </div>

                              {/* Stepper */}
                              <div className="flex items-center border border-[var(--border)] rounded-lg bg-[var(--surface-muted)] overflow-hidden">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.listingId, item.quantity - 1)}
                                  className="p-1 text-[var(--text-secondary)] hover:bg-[var(--border)] transition-colors"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                                <span className="px-2.5 text-xs font-bold text-[var(--text-dark)] select-none">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.listingId, item.quantity + 1)}
                                  disabled={item.quantity >= item.listing.quantity}
                                  className="p-1 text-[var(--text-secondary)] hover:bg-[var(--border)] disabled:opacity-40 transition-colors"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            </div>

                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Seller Package Shipping Note */}
                    <div className="px-4 py-2 bg-[var(--surface-muted)]/50 border-t border-[var(--border)] flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                      <span>Standard India Courier</span>
                      <span className="font-semibold text-[var(--text-dark)]">
                        {formatINR(group.shippingFeePaise)}
                      </span>
                    </div>

                  </div>
                ))}

                {/* Trust Guarantee Box */}
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs flex items-start gap-2.5 text-emerald-800 dark:text-emerald-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-bold">ReadShelf Escrow Protection:</span> Sellers are paid only after you receive and confirm your book within 7 days.
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cart.items.length > 0 && (
            <div className="p-6 border-t border-[var(--border)] bg-[var(--surface-muted)] space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[var(--text-secondary)]">
                  <span>Books Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})</span>
                  <span className="font-semibold text-[var(--text-dark)]">{formatINR(cart.subtotalPaise)}</span>
                </div>
                <div className="flex justify-between text-[var(--text-secondary)]">
                  <span className="flex items-center gap-1">
                    <span>Shipping Total ({cart.groupedBySeller.length} {cart.groupedBySeller.length === 1 ? "parcel" : "parcels"})</span>
                  </span>
                  <span className="font-semibold text-[var(--text-dark)]">{formatINR(cart.shippingTotalPaise)}</span>
                </div>
                {cart.totalSavingsPaise > 0 && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                    <span>Total MRP Savings</span>
                    <span>-{formatINR(cart.totalSavingsPaise)}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-[var(--border)] flex justify-between text-base font-extrabold text-[var(--text-dark)]">
                  <span>Estimated Total</span>
                  <span className="text-amber-600 dark:text-amber-400">{formatINR(cart.totalPaise)}</span>
                </div>
                <p className="text-[10px] text-[var(--text-muted)] text-right">
                  Inclusive of all taxes & buyer protection fee
                </p>
              </div>

              {/* Checkout Action Button */}
              <div className="space-y-2">
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-md shadow-amber-500/20 active:scale-[0.99] transition-all"
                >
                  <span>Proceed to Secure Checkout</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full text-center text-xs font-semibold text-[var(--text-secondary)] hover:text-amber-600 transition-colors py-1"
                >
                  Continue Shopping
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
