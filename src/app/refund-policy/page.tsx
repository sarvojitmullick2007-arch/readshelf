import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | ReadShelf India",
  description: "ReadShelf refund and cancellation guidelines under the Consumer Protection E-Commerce Rules 2020.",
};

export default function RefundPolicyPage() {
  return (
    <div className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-[var(--text-secondary)]">
      <div className="border-b border-[var(--border)] pb-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-600">BUYER ASSURANCE</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-[var(--text-dark)]">
          Refund & Cancellation Policy
        </h1>
        <p className="text-xs text-[var(--text-muted)]">
          In compliance with the Consumer Protection (E-Commerce) Rules, 2020
        </p>
      </div>

      <div className="prose max-w-none text-xs sm:text-sm space-y-6 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-dark)] font-display">
            1. Buyer Cancellations
          </h2>
          <p>
            Buyers may cancel an order before the seller dispatches the package. A 100% refund is processed instantly to the original payment method with zero cancellation fees.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-dark)] font-display">
            2. Returns & Misrepresentation Claims
          </h2>
          <p>
            If a book delivered does not match the listing condition (e.g. marked Like New but received with scribbles or torn pages), buyers can initiate a return within {siteConfig.operationalWindows.disputeWindowDays} days of delivery.
            Once return transit is verified, a complete refund of the book price and shipping fee is credited within 3-5 business days.
          </p>
        </section>
      </div>
    </div>
  );
}
