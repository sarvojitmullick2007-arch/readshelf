import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Use | ReadShelf India",
  description: "Terms of Use and User Agreement governing ReadShelf marketplace platform services.",
};

export default function TermsPage() {
  return (
    <div className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-[var(--text-secondary)]">
      
      <div className="border-b border-[var(--border)] pb-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-600">LEGAL AGREEMENT</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-[var(--text-dark)]">
          Terms of Use
        </h1>
        <p className="text-xs text-[var(--text-muted)]">
          Last updated: October 2026 • Governing Law: Laws of the Republic of India
        </p>
      </div>

      <div className="prose max-w-none text-xs sm:text-sm space-y-6 leading-relaxed">
        
        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-dark)] font-display">
            1. Introduction & Acceptance
          </h2>
          <p>
            Welcome to ReadShelf, operated by {siteConfig.business.legalEntityName} ("ReadShelf", "we", "us", or "our"). 
            These Terms of Use govern your access to and use of our marketplace website located at {siteConfig.url} and related services.
            By accessing or using our marketplace as a buyer, seller, or visitor, you agree to be bound by these Terms and our related policies.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-dark)] font-display">
            2. Nature of the Marketplace
          </h2>
          <p>
            ReadShelf provides an online marketplace platform that enables independent sellers (including individuals selling used books and registered bookstore merchants) to list physical books for sale, and buyers to purchase such physical copies.
            ReadShelf facilitates transactions, payments, and condition verification escrow holds, but does not own, manufacture, or take title to physical seller inventory.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-dark)] font-display">
            3. User Registration & Eligibility
          </h2>
          <p>
            To use certain features, such as listing a book or making a purchase, you must provide accurate, current, and complete information, including a valid Indian mobile number and email address. You are responsible for safeguarding your account credentials.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-dark)] font-display">
            4. Escrow Mechanism & Money Flow
          </h2>
          <p>
            All buyer payments are collected upfront via our designated payment aggregator and held in a nodal escrow facility. Payouts are released to the seller only after confirmed physical delivery and expiry of the {siteConfig.operationalWindows.disputeWindowDays}-day buyer return window without an unresolved dispute.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-dark)] font-display">
            5. Prohibited Items & Copyright Protection
          </h2>
          <p>
            Users are strictly prohibited from listing or selling:
          </p>
          <ul className="list-disc list-inside space-y-1 pl-2">
            <li>Pirated copies, unauthorized photocopies, or counterfeit editions.</li>
            <li>Stolen or illegally acquired books.</li>
            <li>Books violating the Copyright Act, 1957 or Information Technology Act, 2000.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-dark)] font-display">
            6. Grievance Redressal Mechanism
          </h2>
          <p>
            Pursuant to the Consumer Protection (E-Commerce) Rules, 2020, ReadShelf has appointed a Grievance Officer:
          </p>
          <div className="p-4 rounded-xl bg-[var(--surface-card)] border border-[var(--border)] text-xs space-y-1">
            <p><strong>Name:</strong> {siteConfig.business.grievanceOfficer.name}</p>
            <p><strong>Designation:</strong> {siteConfig.business.grievanceOfficer.designation}</p>
            <p><strong>Email:</strong> {siteConfig.business.grievanceOfficer.email}</p>
            <p><strong>Registered Address:</strong> {siteConfig.business.registeredOffice}</p>
          </div>
        </section>

      </div>

    </div>
  );
}
