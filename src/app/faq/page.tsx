import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle, ChevronRight, ShieldCheck, Truck, RefreshCw, DollarSign } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ) | ReadShelf India",
  description: "Find answers to commonly asked questions about buying used books, selling books, shipping couriers, escrow payments, and returns on ReadShelf.",
};

const FAQS = [
  {
    q: "How does ReadShelf ensure buyers receive genuine, described books?",
    a: "Every transaction is escrow-protected. ReadShelf collects the payment from the buyer upfront and holds it in reserve. Sellers only receive their payout 7 days after delivery confirmation, giving buyers ample time to verify condition and authenticity.",
  },
  {
    q: "Who handles shipping?",
    a: "In ReadShelf's peer-to-peer marketplace model, the seller packages and ships the physical book directly to the buyer using registered Indian couriers (India Post Speed Post, Delhivery, Blue Dart, DTDC, etc.). The buyer pays a standard shipping fee (typically ₹49) which is reimbursed to the seller upon completed delivery.",
  },
  {
    q: "What if the book I receive is damaged or missing pages?",
    a: "You have a full 7-day return and dispute window. Open a dispute through your account with photos of the book and packaging. If the book was misrepresented or damaged, we pause the seller payout and issue you a 100% refund.",
  },
  {
    q: "How much does it cost to sell books on ReadShelf?",
    a: "Listing books is 100% free! We do not charge any upfront insertion fees. When your book sells, ReadShelf deducts an 8% platform fee plus a flat ₹10 transaction fee. You receive the remaining sale amount plus the shipping allowance directly into your bank account.",
  },
  {
    q: "How long does a seller have to dispatch an order?",
    a: "Sellers are required to accept and dispatch orders within 72 hours (3 business days). If a seller fails to ship within this window, the order is automatically cancelled and the buyer is promptly refunded.",
  },
  {
    q: "Can bookstores and commercial sellers list on ReadShelf?",
    a: "Yes! Individual readers, university students, antiquarian collectors, and registered bookstores across India can list both pre-owned and new books on ReadShelf.",
  },
  {
    q: "Are photocopied or pirated books allowed?",
    a: "No. ReadShelf strictly prohibits pirated editions, unauthorized photocopies, and counterfeit prints. Violators face immediate listing removal, account suspension, and forfeiture of funds under Indian Copyright Act and IT Act guidelines.",
  },
  {
    q: "How do I contact the Grievance Officer?",
    a: `Under the Consumer Protection (E-Commerce) Rules 2020, ReadShelf has a designated Grievance Officer: ${siteConfig.business.grievanceOfficer.name}. You can reach them at ${siteConfig.business.grievanceOfficer.email} with your order number.`,
  },
];

export default function FAQPage() {
  return (
    <div className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 font-bold text-xs border border-amber-500/20">
          <HelpCircle className="w-4 h-4" />
          <span>HELP & SUPPORT CENTER</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-[var(--text-dark)] tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
          Everything you need to know about buying, selling, shipping, and escrow payments on India's book marketplace.
        </p>
      </div>

      {/* FAQ Accordion List */}
      <div className="space-y-4">
        {FAQS.map((faq, idx) => (
          <div
            key={idx}
            className="p-6 sm:p-7 rounded-2xl bg-[var(--surface-card)] border border-[var(--border)] space-y-2 hover:border-amber-500/40 transition-colors shadow-2xs"
          >
            <h2 className="text-base sm:text-lg font-bold font-display text-[var(--text-dark)]">
              {faq.q}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {faq.a}
            </p>
          </div>
        ))}
      </div>

      {/* Still Need Help Box */}
      <div className="p-8 rounded-3xl bg-[var(--surface-muted)] border border-[var(--border)] text-center space-y-3">
        <h3 className="text-lg font-bold font-display text-[var(--text-dark)]">
          Still have a question?
        </h3>
        <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md mx-auto">
          Our customer support and grievance team is available Monday to Saturday (9 AM - 6 PM IST).
        </p>
        <div className="pt-2">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-colors"
          >
            <span>Contact Customer Support</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

    </div>
  );
}
