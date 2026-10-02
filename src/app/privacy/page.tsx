import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy | ReadShelf India (DPDP Act 2023)",
  description: "ReadShelf Privacy Policy explaining personal data collection, processing, user rights, and protection under the Digital Personal Data Protection Act 2023.",
};

export default function PrivacyPage() {
  return (
    <div className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-[var(--text-secondary)]">
      
      <div className="border-b border-[var(--border)] pb-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-600">DATA PRIVACY NOTICE</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-[var(--text-dark)]">
          Privacy Policy
        </h1>
        <p className="text-xs text-[var(--text-muted)]">
          Compliant with the Digital Personal Data Protection Act, 2023 (DPDP Act) • Republic of India
        </p>
      </div>

      <div className="prose max-w-none text-xs sm:text-sm space-y-6 leading-relaxed">
        
        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-dark)] font-display">
            1. Overview & Data Fiduciary Details
          </h2>
          <p>
            {siteConfig.business.legalEntityName} operates ReadShelf as a Data Fiduciary under the provisions of the Digital Personal Data Protection Act, 2023. We are committed to processing your personal data transparently, lawfully, and solely for specified marketplace purposes.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-dark)] font-display">
            2. Personal Data We Collect
          </h2>
          <p>We collect and process the following categories of personal data:</p>
          <ul className="list-disc list-inside space-y-1 pl-2">
            <li><strong>Identity & Contact:</strong> Full name, verified email address, and 10-digit Indian mobile number.</li>
            <li><strong>Delivery & Logistics:</strong> Physical street addresses, landmarks, city, state, and 6-digit PIN code to facilitate courier pickups and deliveries.</li>
            <li><strong>Seller Payout Info:</strong> Bank account / IFSC or UPI reference for escrow disbursements. We NEVER store raw debit/credit card numbers or CVV.</li>
            <li><strong>Transactional Records:</strong> Orders, SubOrders, listing condition photos, and dispute communications.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-dark)] font-display">
            3. Purpose of Processing & Data Sharing
          </h2>
          <p>
            Your data is shared with third parties strictly on a need-to-know basis:
          </p>
          <ul className="list-disc list-inside space-y-1 pl-2">
            <li><strong>Logistics Partners:</strong> Buyer delivery address and contact phone are shared with the seller and integrated courier partners solely to execute parcel transit.</li>
            <li><strong>Payment Gateways:</strong> Payment transactions are handled directly by RBI-licensed payment aggregators (Razorpay) adhering to PCI-DSS standards.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-dark)] font-display">
            4. Your Rights as a Data Principal
          </h2>
          <p>
            Under the DPDP Act 2023, you have the right to access a summary of your personal data, seek correction or erasure of inaccurate or outdated data, and withdraw previously granted consent.
            To exercise these rights, submit a request to our Data Protection & Grievance desk at {siteConfig.business.supportEmail}.
          </p>
        </section>

      </div>

    </div>
  );
}
