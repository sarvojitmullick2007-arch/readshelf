import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, CheckCircle2, Lock, Clock, HelpCircle, ArrowRight, RefreshCw, AlertTriangle } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "ReadShelf Buyer Protection & Escrow Guarantee",
  description: "Learn how ReadShelf protects buyers with held escrow payments, 7-day condition verification, and 100% money-back guarantee on misrepresented books.",
};

export default function BuyerProtectionPage() {
  return (
    <div className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Hero */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold text-xs border border-emerald-500/20">
          <ShieldCheck className="w-4 h-4" />
          <span>100% SECURE MARKETPLACE</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-[var(--text-dark)] tracking-tight">
          ReadShelf Buyer Protection
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
          Every book purchased on ReadShelf is safeguarded by our automated escrow system. Sellers are paid only after you receive, inspect, and confirm your copy.
        </p>
      </div>

      {/* 4 Pillars of Protection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="p-6 sm:p-8 rounded-3xl bg-[var(--surface-card)] border border-[var(--border)] space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold font-display text-[var(--text-dark)]">
            1. Escrow Payment Hold
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            When you pay, your money is held in a dedicated reserve escrow account. It is NOT transferred to the seller immediately. The seller must first ship the physical book and provide valid courier tracking.
          </p>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-[var(--surface-card)] border border-[var(--border)] space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold font-display text-[var(--text-dark)]">
            2. 7-Day Inspection Window
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            From the moment your package is marked as delivered by the courier, you have a full {siteConfig.operationalWindows.disputeWindowDays} days to inspect the condition, binding, and pages before seller payout release.
          </p>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-[var(--surface-card)] border border-[var(--border)] space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
            <RefreshCw className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold font-display text-[var(--text-dark)]">
            3. Condition Guarantee & Returns
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            If the book received has severe undisclosed damage, missing pages, or was misrepresented (e.g. marked Like New but has heavy highlighting), ReadShelf steps in to authorize a full replacement or refund.
          </p>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-[var(--surface-card)] border border-[var(--border)] space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-600 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold font-display text-[var(--text-dark)]">
            4. Anti-Piracy Zero Tolerance
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            Counterfeit, bootlegged, or pirated photocopies are strictly prohibited under our seller code of conduct. Any detected counterfeit results in instant buyer refund and permanent seller banning.
          </p>
        </div>

      </div>

      {/* How a Dispute Works */}
      <div className="p-8 sm:p-10 rounded-3xl bg-[var(--surface-muted)] border border-[var(--border)] space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold font-display text-[var(--text-dark)]">
          What happens if there is an issue with your book?
        </h2>
        <div className="space-y-4 text-xs sm:text-sm text-[var(--text-secondary)]">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
              1
            </div>
            <div>
              <strong className="text-[var(--text-dark)]">Open a Dispute within 7 Days:</strong> Go to your order details and click "Report an Issue" with photo evidence of the packaging and damage.
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
              2
            </div>
            <div>
              <strong className="text-[var(--text-dark)]">Payout is Automatically Frozen:</strong> Seller funds remain locked in escrow while our mediation team reviews the original listing notes against the delivered copy.
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
              3
            </div>
            <div>
              <strong className="text-[var(--text-dark)]">Resolution in 24-48 Hours:</strong> If misrepresented, you receive a prepaid return label and 100% refund processed back to your original payment method.
            </div>
          </div>
        </div>

        <div className="pt-2">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 hover:underline"
          >
            <span>Have questions? Contact Grievance & Buyer Support</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

    </div>
  );
}
