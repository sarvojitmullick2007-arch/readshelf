import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Seller Agreement & Code of Conduct | ReadShelf India",
  description: "Terms and conditions governing book sellers, catalog listings, condition accuracy, commission fees, and packaging standards.",
};

export default function SellerAgreementPage() {
  return (
    <div className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-[var(--text-secondary)]">
      
      <div className="border-b border-[var(--border)] pb-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-600">SELLER TERMS</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-[var(--text-dark)]">
          Seller Agreement & Code of Conduct
        </h1>
        <p className="text-xs text-[var(--text-muted)]">
          Applies to all individual readers, bookshops, and publishers listing physical books on ReadShelf India
        </p>
      </div>

      <div className="prose max-w-none text-xs sm:text-sm space-y-6 leading-relaxed">
        
        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-dark)] font-display">
            1. Listing Authenticity & Accuracy
          </h2>
          <p>
            Every seller covenants and warrants that:
          </p>
          <ul className="list-disc list-inside space-y-1 pl-2">
            <li>All books offered are genuine, authentic physical copies and NOT pirated, photocopied, or unauthorized reproductions.</li>
            <li>Book conditions are strictly graded according to the official ReadShelf guidelines (New, Like New, Very Good, Good, Acceptable).</li>
            <li>All physical flaws, highlights, annotations, page tears, or loose bindings are clearly disclosed in the listing condition notes.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-dark)] font-display">
            2. Dispatch Timeframes & Packaging Standards
          </h2>
          <p>
            Sellers must accept and dispatch confirmed orders within {siteConfig.operationalWindows.sellerDispatchWindowHours} hours (3 days). Books must be packaged in waterproof inner protection and reinforced outer envelopes/cardboard to prevent transit damage.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-dark)] font-display">
            3. Commission & Escrow Payouts
          </h2>
          <p>
            ReadShelf deducts an {siteConfig.commission.percentage}% marketplace fee plus a flat ₹{siteConfig.commission.flatFeePaise / 100} fee per sold listing.
            Payouts are credited via NEFT/UPI after confirmed delivery and expiry of the {siteConfig.operationalWindows.disputeWindowDays}-day buyer return window.
          </p>
        </section>

      </div>

    </div>
  );
}
