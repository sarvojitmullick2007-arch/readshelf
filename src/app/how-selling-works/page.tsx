import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PlusCircle, Search, Camera, Truck, DollarSign, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatINR } from "@/lib/formatters";

export const metadata: Metadata = {
  title: "How Selling Works on ReadShelf | Zero Listing Fees",
  description: "Learn how to sell your used and new physical books on ReadShelf India. Step-by-step guide to listing, packing, shipping, and fast escrow payouts.",
};

export default function HowSellingWorksPage() {
  return (
    <div className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Hero */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 font-bold text-xs border border-amber-500/20">
          <DollarSign className="w-4 h-4" />
          <span>TURN YOUR SHELF INTO CASH</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-[var(--text-dark)] tracking-tight">
          How Selling Works on ReadShelf
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
          From novels you've read to college textbooks and bookstore stock, list physical books in 60 seconds with zero upfront fees. We only earn when you make a sale.
        </p>
        <div className="pt-2">
          <Link
            href="/sell"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-sm shadow-md shadow-amber-500/20 active:scale-95 transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>List a Book Now — Free</span>
          </Link>
        </div>
      </div>

      {/* 4 Step Process */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold font-display text-[var(--text-dark)] text-center">
          Simple 4-Step Selling Journey
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-[var(--surface-card)] border border-[var(--border)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-sm">
              Step 1
            </div>
            <h3 className="text-lg font-bold font-display text-[var(--text-dark)]">
              Scan or Search Your Book
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              Enter the 13-digit ISBN or title. ReadShelf automatically pulls book metadata (cover, author, page count, and retail MRP), saving you typing time.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[var(--surface-card)] border border-[var(--border)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-sm">
              Step 2
            </div>
            <h3 className="text-lg font-bold font-display text-[var(--text-dark)]">
              Set Condition & Price
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              Pick the honest condition (New to Acceptable). Add notes disclosing any marks or folds. Set your selling price—our calculator immediately shows your net take-home earnings.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[var(--surface-card)] border border-[var(--border)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-sm">
              Step 3
            </div>
            <h3 className="text-lg font-bold font-display text-[var(--text-dark)]">
              Pack & Ship When Sold
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              When a buyer purchases your copy, you receive an instant SMS and email alert. Securely wrap the book with waterproof protection and dispatch via Speed Post or your preferred courier within 72 hours.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[var(--surface-card)] border border-[var(--border)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-sm">
              Step 4
            </div>
            <h3 className="text-lg font-bold font-display text-[var(--text-dark)]">
              Receive Bank Payout
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              Once delivered, your earnings (including courier reimbursement) are released directly to your Indian bank account via NEFT/UPI after the 7-day inspection window.
            </p>
          </div>
        </div>
      </div>

      {/* Transparent Fees Box */}
      <div className="p-8 sm:p-10 rounded-3xl bg-[var(--surface-muted)] border border-[var(--border)] space-y-4">
        <h2 className="text-xl font-bold font-display text-[var(--text-dark)]">
          ReadShelf Seller Fee Structure
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          We believe in complete transparency. There are no monthly listing subscriptions, no insertion fees, and no hidden penalties.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border)] text-center space-y-1">
            <span className="text-2xl font-black font-display text-amber-600">₹0</span>
            <p className="text-xs font-bold text-[var(--text-dark)]">Listing Fee</p>
            <p className="text-[11px] text-[var(--text-muted)]">List as many books as you wish for free</p>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border)] text-center space-y-1">
            <span className="text-2xl font-black font-display text-amber-600">{siteConfig.commission.percentage}% + ₹10</span>
            <p className="text-xs font-bold text-[var(--text-dark)]">Success Fee</p>
            <p className="text-[11px] text-[var(--text-muted)]">Only charged when your book successfully sells</p>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border)] text-center space-y-1">
            <span className="text-2xl font-black font-display text-amber-600">100%</span>
            <p className="text-xs font-bold text-[var(--text-dark)]">Shipping Pass-Through</p>
            <p className="text-[11px] text-[var(--text-muted)]">Courier fees paid by buyer go directly to you</p>
          </div>
        </div>
      </div>

    </div>
  );
}
