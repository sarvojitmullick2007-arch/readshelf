import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Shipping & Courier Policy | ReadShelf India",
  description: "ReadShelf shipping timeframes, Indian courier partners, and packaging guidelines.",
};

export default function ShippingPolicyPage() {
  return (
    <div className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-[var(--text-secondary)]">
      <div className="border-b border-[var(--border)] pb-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-600">DELIVERY & LOGISTICS</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-[var(--text-dark)]">
          Shipping & Courier Policy
        </h1>
        <p className="text-xs text-[var(--text-muted)]">
          Peer-to-peer Indian book delivery guidelines
        </p>
      </div>

      <div className="prose max-w-none text-xs sm:text-sm space-y-6 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-dark)] font-display">
            1. P2P Shipping Model
          </h2>
          <p>
            Because ReadShelf is a multi-seller physical marketplace, each book is shipped directly by its seller from their home or bookstore across India. If your order contains books from multiple sellers, you will receive separate packages from each seller with individual tracking numbers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-dark)] font-display">
            2. Dispatch & Delivery Timelines
          </h2>
          <ul className="list-disc list-inside space-y-1 pl-2">
            <li><strong>Seller Dispatch:</strong> Within {siteConfig.operationalWindows.sellerDispatchWindowHours} hours of order placement.</li>
            <li><strong>Courier Transit Time:</strong> 2 to 5 business days for metro locations; 4 to 7 business days for regional and non-metro PIN codes.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-dark)] font-display">
            3. Approved Couriers
          </h2>
          <p>Sellers may use registered logistics providers including India Post Speed Post, Delhivery, Blue Dart, DTDC, Ekart, and Shadowfax.</p>
        </section>
      </div>
    </div>
  );
}
