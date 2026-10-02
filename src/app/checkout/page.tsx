"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  ShieldCheck, 
  Truck, 
  CreditCard, 
  CheckCircle2, 
  Store, 
  MapPin, 
  ArrowLeft, 
  Lock, 
  Printer, 
  Sparkles,
  AlertCircle
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/formatters";
import { INDIAN_STATES } from "@/types";
import { siteConfig } from "@/config/site";
import confetti from "canvas-confetti";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, clearCart } = useCart();

  // Address fields
  const [fullName, setFullName] = useState("Priya Sharma");
  const [phone, setPhone] = useState("9876543210");
  const [email, setEmail] = useState("priya.sharma@example.com");
  const [streetAddress, setStreetAddress] = useState("Flat 402, Green Glen Layout, Bellandur");
  const [city, setCity] = useState("Bengaluru");
  const [state, setState] = useState<string>("Karnataka");
  const [pinCode, setPinCode] = useState("560103");

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState<"UPI" | "CARD" | "NETBANKING">("UPI");
  const [upiId, setUpiId] = useState("priya@oksbi");
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderReceipt, setOrderReceipt] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!fullName.trim() || !phone.trim() || !email.trim() || !streetAddress.trim() || !pinCode.trim()) {
      setErrorMessage("Please complete all required delivery details.");
      return;
    }

    if (!/^[1-9][0-9]{5}$/.test(pinCode)) {
      setErrorMessage("Please provide a valid 6-digit Indian PIN code.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setErrorMessage("Please provide a valid 10-digit Indian mobile number.");
      return;
    }

    setIsProcessing(true);

    // Simulate secure Razorpay gateway escrow order creation
    setTimeout(() => {
      setIsProcessing(false);

      const generatedOrder = {
        orderId: `RS-${Date.now().toString().slice(-6)}`,
        date: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        buyer: {
          fullName,
          phone,
          email,
          address: `${streetAddress}, ${city}, ${state} - ${pinCode}`,
        },
        packages: cart.groupedBySeller.map((group, idx) => ({
          subOrderId: `PKG-${idx + 1}-${group.sellerId.toUpperCase()}`,
          sellerName: group.seller.displayName,
          sellerLocation: `${group.seller.shipFromCity}, ${group.seller.shipFromState}`,
          items: group.items,
          subtotalPaise: group.subtotalPaise,
          shippingFeePaise: group.shippingFeePaise,
          totalPaise: group.sellerTotalPaise,
          estimatedDispatch: "24-48 hours",
          estimatedDelivery: "3-5 business days via Indian Courier",
        })),
        financials: {
          subtotalPaise: cart.subtotalPaise,
          shippingTotalPaise: cart.shippingTotalPaise,
          totalPaise: cart.totalPaise,
          totalSavingsPaise: cart.totalSavingsPaise,
          paymentMethod,
        },
      };

      setOrderReceipt(generatedOrder);
      clearCart();

      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.5 },
        });
      } catch {
        // Ignored
      }
    }, 1200);
  };

  if (orderReceipt) {
    return (
      <div className="py-10 sm:py-16 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in">
        
        {/* Success Header */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[var(--surface-card)] border border-emerald-500/30 text-center space-y-4 shadow-xl">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10" aria-hidden="true" />
          </div>

          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              PAYMENT SECURED IN ESCROW
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-[var(--text-dark)]">
              Order Confirmed & Protected!
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Order #{orderReceipt.orderId} • Confirmation email sent to <span className="font-semibold text-[var(--text-dark)]">{orderReceipt.buyer.email}</span>
            </p>
          </div>

          {/* Escrow Badge Notice */}
          <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 text-xs text-emerald-800 dark:text-emerald-300 text-left flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">How Escrow Works for this Order:</span> Your payment of {formatINR(orderReceipt.financials.totalPaise)} is securely held by ReadShelf. 
              Sellers will not receive payouts until you receive your packages and verify their condition within 7 days.
            </div>
          </div>
        </div>

        {/* Packages Breakdown */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold font-display text-[var(--text-dark)]">
            Shipments ({orderReceipt.packages.length} {orderReceipt.packages.length === 1 ? "Package" : "Packages"})
          </h2>

          {orderReceipt.packages.map((pkg: any) => (
            <div key={pkg.subOrderId} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] overflow-hidden shadow-xs">
              <div className="px-5 py-3.5 bg-[var(--surface-muted)] border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <Store className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span className="font-bold text-[var(--text-dark)]">
                    Shipped by: {pkg.sellerName}
                  </span>
                </div>
                <span className="font-mono text-[var(--text-muted)]">{pkg.subOrderId}</span>
              </div>

              <div className="p-5 divide-y divide-[var(--border)]">
                {pkg.items.map((item: any) => (
                  <div key={item.listingId} className="py-3 first:pt-0 last:pb-0 flex justify-between items-center text-sm">
                    <div>
                      <h4 className="font-bold text-[var(--text-dark)]">{item.book.title}</h4>
                      <p className="text-xs text-[var(--text-muted)]">
                        Condition: <span className="font-semibold text-amber-600">{item.listing.condition.replace("_", " ")}</span> • Qty: {item.quantity}
                      </p>
                    </div>
                    <span className="font-bold text-[var(--text-dark)]">
                      {formatINR(item.listing.pricePaise * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="px-5 py-3 bg-[var(--surface-muted)]/50 border-t border-[var(--border)] flex justify-between text-xs text-[var(--text-secondary)]">
                <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-medium">
                  <Truck className="w-3.5 h-3.5" />
                  <span>Estimated dispatch: {pkg.estimatedDispatch} from {pkg.sellerLocation}</span>
                </div>
                <span className="font-semibold text-[var(--text-dark)]">
                  Package Total: {formatINR(pkg.totalPaise)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Delivery & Billing Summary */}
        <div className="p-6 rounded-2xl bg-[var(--surface-card)] border border-[var(--border)] space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Delivery & Payment Details
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-[var(--text-muted)] block">Delivery Address:</span>
              <p className="font-semibold text-[var(--text-dark)] mt-0.5">{orderReceipt.buyer.fullName}</p>
              <p className="text-[var(--text-secondary)]">{orderReceipt.buyer.address}</p>
              <p className="text-[var(--text-secondary)]">Phone: {orderReceipt.buyer.phone}</p>
            </div>
            <div>
              <span className="text-[var(--text-muted)] block">Payment Summary:</span>
              <p className="font-semibold text-[var(--text-dark)] mt-0.5">Method: {orderReceipt.financials.paymentMethod}</p>
              <p className="text-[var(--text-secondary)]">Status: Confirmed & Escrowed</p>
              <p className="text-base font-extrabold text-amber-600 dark:text-amber-400 mt-1">
                Total Paid: {formatINR(orderReceipt.financials.totalPaise)}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[var(--border)] text-[var(--text-dark)] hover:bg-[var(--surface-muted)] font-bold text-sm transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Print Tax Receipt</span>
          </button>

          <Link
            href="/books"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-xs transition-colors"
          >
            <span>Continue Browsing Marketplace</span>
          </Link>
        </div>

      </div>
    );
  }

  // If cart is empty and no receipt
  if (cart.items.length === 0) {
    return (
      <div className="py-20 max-w-xl mx-auto px-4 text-center space-y-4">
        <h1 className="text-2xl font-bold font-display text-[var(--text-dark)]">
          Your Cart is Empty
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Add some books from verified sellers to proceed to checkout.
        </p>
        <Link
          href="/books"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-600 text-white font-bold text-sm shadow-xs"
        >
          <span>Browse Book Catalog</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="py-8 sm:py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Checkout Title */}
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/books"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 hover:underline mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Continue Shopping</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-[var(--text-dark)]">
            Secure Marketplace Checkout
          </h1>
        </div>
        <div className="flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
          <Lock className="w-3.5 h-3.5" />
          <span>256-Bit SSL Escrow</span>
        </div>
      </div>

      {errorMessage && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-400 text-xs font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Main Grid: Forms (7 cols) vs Order Summary (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Address and Payment Forms (7 cols) */}
        <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-6">
          
          {/* Shipping Address Section */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[var(--surface-card)] border border-[var(--border)] space-y-4">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <h2 className="text-base font-bold font-display text-[var(--text-dark)]">
                Delivery Details
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-[var(--text-dark)]">Recipient Full Name *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[var(--text-dark)]">Mobile Number (Courier SMS) *</label>
                <input
                  type="tel"
                  maxLength={10}
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
                />
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="font-semibold text-[var(--text-dark)]">Email Address (Order Tracking & Tax Receipt) *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="font-semibold text-[var(--text-dark)]">Street Address (House/Flat No., Building, Street) *</label>
                <input
                  type="text"
                  required
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[var(--text-dark)]">City / District *</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[var(--text-dark)]">State *</label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                >
                  {INDIAN_STATES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[var(--text-dark)]">PIN Code (6-digit) *</label>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Section */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[var(--surface-card)] border border-[var(--border)] space-y-4">
            <div className="flex items-center gap-2.5">
              <CreditCard className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <h2 className="text-base font-bold font-display text-[var(--text-dark)]">
                Payment Method (Escrow Protected)
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod("UPI")}
                className={`p-3.5 rounded-xl border text-left text-xs transition-all ${
                  paymentMethod === "UPI"
                    ? "border-amber-600 bg-amber-500/10 font-bold"
                    : "border-[var(--border)] bg-[var(--surface)] font-medium"
                }`}
              >
                <span className="block text-sm">UPI (Instant)</span>
                <span className="text-[11px] text-[var(--text-muted)]">GPay, PhonePe, Paytm, BHIM</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("CARD")}
                className={`p-3.5 rounded-xl border text-left text-xs transition-all ${
                  paymentMethod === "CARD"
                    ? "border-amber-600 bg-amber-500/10 font-bold"
                    : "border-[var(--border)] bg-[var(--surface)] font-medium"
                }`}
              >
                <span className="block text-sm">Credit / Debit Card</span>
                <span className="text-[11px] text-[var(--text-muted)]">Visa, Mastercard, RuPay</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("NETBANKING")}
                className={`p-3.5 rounded-xl border text-left text-xs transition-all ${
                  paymentMethod === "NETBANKING"
                    ? "border-amber-600 bg-amber-500/10 font-bold"
                    : "border-[var(--border)] bg-[var(--surface)] font-medium"
                }`}
              >
                <span className="block text-sm">Net Banking</span>
                <span className="text-[11px] text-[var(--text-muted)]">SBI, HDFC, ICICI, Axis</span>
              </button>
            </div>

            {paymentMethod === "UPI" && (
              <div className="space-y-1 pt-1">
                <label className="block text-xs font-semibold text-[var(--text-dark)]">
                  Enter your VPA / UPI ID
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="e.g. mobile@upi"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
                />
              </div>
            )}

            {/* Escrow Guarantee Statement */}
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs flex items-start gap-2.5 text-emerald-800 dark:text-emerald-300">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Buyer Escrow Protection:</strong> ReadShelf holds your payment in a dedicated nodal escrow account. Sellers are paid only after you inspect and confirm your book.
              </span>
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 disabled:opacity-50 text-white shadow-md shadow-amber-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>{isProcessing ? "Processing Escrow Payment..." : `Pay ${formatINR(cart.totalPaise)} Securely`}</span>
            </button>
          </div>

        </form>

        {/* Right: Multi-Seller Order Summary (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          <div className="p-6 rounded-2xl bg-[var(--surface-card)] border border-[var(--border)] space-y-5">
            <h2 className="text-base font-bold font-display text-[var(--text-dark)]">
              Order Packages ({cart.groupedBySeller.length})
            </h2>

            {/* Packages List */}
            <div className="space-y-4">
              {cart.groupedBySeller.map((group, idx) => (
                <div key={group.sellerId} className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/50 p-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between font-semibold text-[var(--text-dark)]">
                    <span className="flex items-center gap-1.5 truncate max-w-[200px]">
                      <Store className="w-3.5 h-3.5 text-amber-600" />
                      {group.seller.displayName}
                    </span>
                    <span className="text-[var(--text-muted)] font-normal text-[11px]">
                      Package {idx + 1}
                    </span>
                  </div>

                  <div className="divide-y divide-[var(--border)]">
                    {group.items.map((item) => (
                      <div key={item.listingId} className="py-2 flex justify-between items-center">
                        <div className="pr-2 truncate">
                          <p className="font-semibold text-[var(--text-dark)] truncate">{item.book.title}</p>
                          <p className="text-[11px] text-[var(--text-muted)]">
                            Condition: {item.listing.condition.replace("_", " ")} × {item.quantity}
                          </p>
                        </div>
                        <span className="font-bold text-[var(--text-dark)] shrink-0">
                          {formatINR(item.listing.pricePaise * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-[var(--border)] flex justify-between text-[11px] text-[var(--text-secondary)]">
                    <span>Shipping from {group.seller.shipFromCity}:</span>
                    <span className="font-semibold">{formatINR(group.shippingFeePaise)}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Financial Totals */}
            <div className="pt-2 border-t border-[var(--border)] space-y-2 text-xs">
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>Books Subtotal</span>
                <span className="font-semibold text-[var(--text-dark)]">{formatINR(cart.subtotalPaise)}</span>
              </div>
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>Total Shipping ({cart.groupedBySeller.length} parcels)</span>
                <span className="font-semibold text-[var(--text-dark)]">{formatINR(cart.shippingTotalPaise)}</span>
              </div>
              {cart.totalSavingsPaise > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                  <span>Total MRP Savings</span>
                  <span>-{formatINR(cart.totalSavingsPaise)}</span>
                </div>
              )}
              <div className="pt-2 border-t border-[var(--border)] flex justify-between text-lg font-extrabold text-[var(--text-dark)]">
                <span>Total Amount</span>
                <span className="text-amber-600 dark:text-amber-400">{formatINR(cart.totalPaise)}</span>
              </div>
            </div>

          </div>

          {/* Grievance & Consumer Protection Box */}
          <div className="p-4 rounded-xl bg-[var(--surface-muted)] text-[11px] text-[var(--text-muted)] space-y-1 border border-[var(--border)]">
            <p className="font-semibold text-[var(--text-secondary)]">
              Consumer Protection & Dispute Redressal:
            </p>
            <p>
              In accordance with the Consumer Protection (E-Commerce) Rules 2020, ReadShelf provides a 7-day condition grievance resolution window.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
