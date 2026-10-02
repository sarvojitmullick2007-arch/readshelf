import React from "react";
import type { Metadata } from "next";
import { Mail, Phone, MapPin, ShieldCheck, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us & Grievance Redressal | ReadShelf India",
  description: "Get in touch with ReadShelf customer support or our statutory Grievance Officer under the Consumer Protection E-Commerce Rules 2020.",
};

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      <div className="text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-[var(--text-dark)]">
          Contact Us & Support
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl mx-auto">
          Need help with an order, seller payout, or have a question about our marketplace? We are here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* General Support */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[var(--surface-card)] border border-[var(--border)] space-y-4 shadow-xs">
          <div className="flex items-center gap-2.5 text-amber-600">
            <Mail className="w-5 h-5" />
            <h2 className="text-lg font-bold font-display text-[var(--text-dark)]">
              Customer Support Desk
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            For buyer inquiries, tracking questions, and seller listing assistance.
          </p>
          <div className="space-y-2 text-xs divide-y divide-[var(--border)]">
            <div className="py-2 flex justify-between">
              <span className="text-[var(--text-muted)]">Email:</span>
              <a href={`mailto:${siteConfig.business.supportEmail}`} className="font-semibold text-amber-600 hover:underline">
                {siteConfig.business.supportEmail}
              </a>
            </div>
            <div className="py-2 flex justify-between">
              <span className="text-[var(--text-muted)]">Support Phone:</span>
              <span className="font-semibold text-[var(--text-dark)]">{siteConfig.business.supportPhone}</span>
            </div>
            <div className="py-2 flex justify-between">
              <span className="text-[var(--text-muted)]">Operating Hours:</span>
              <span className="text-[var(--text-dark)]">Mon - Sat (9:00 AM - 6:00 PM IST)</span>
            </div>
          </div>
        </div>

        {/* Statutory Grievance Redressal (Mandatory under Indian Law) */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[var(--surface-card)] border border-[var(--border)] space-y-4 shadow-xs">
          <div className="flex items-center gap-2.5 text-emerald-600">
            <ShieldCheck className="w-5 h-5" />
            <h2 className="text-lg font-bold font-display text-[var(--text-dark)]">
              Statutory Grievance Officer
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Appointed under the Consumer Protection (E-Commerce) Rules, 2020.
          </p>
          <div className="space-y-2 text-xs divide-y divide-[var(--border)]">
            <div className="py-2 flex justify-between">
              <span className="text-[var(--text-muted)]">Officer:</span>
              <span className="font-semibold text-[var(--text-dark)]">{siteConfig.business.grievanceOfficer.name}</span>
            </div>
            <div className="py-2 flex justify-between">
              <span className="text-[var(--text-muted)]">Designation:</span>
              <span className="text-[var(--text-dark)]">{siteConfig.business.grievanceOfficer.designation}</span>
            </div>
            <div className="py-2 flex justify-between">
              <span className="text-[var(--text-muted)]">Grievance Email:</span>
              <a href={`mailto:${siteConfig.business.grievanceOfficer.email}`} className="font-semibold text-amber-600 hover:underline">
                {siteConfig.business.grievanceOfficer.email}
              </a>
            </div>
            <div className="py-2 flex justify-between">
              <span className="text-[var(--text-muted)]">Response Time:</span>
              <span className="text-emerald-600 font-semibold">Acknowledgment within 48 hours</span>
            </div>
          </div>
        </div>

      </div>

      {/* Registered Office */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[var(--surface-muted)] border border-[var(--border)] space-y-2 text-xs">
        <h3 className="font-bold text-[var(--text-dark)] text-sm">
          Corporate & Registered Office
        </h3>
        <p className="text-[var(--text-secondary)] leading-relaxed">
          {siteConfig.business.legalEntityName} • CIN: {siteConfig.business.cin} • GSTIN: {siteConfig.business.gstin}
        </p>
        <p className="text-[var(--text-muted)]">
          {siteConfig.business.registeredOffice}
        </p>
      </div>

    </div>
  );
}
