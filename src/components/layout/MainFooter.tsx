"use client";

import React, { useState } from "react";
import Link from "@/components/CustomLink";
import { BookOpen, Heart, Mail, CheckCircle, ArrowRight, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function MainFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail("");
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="bg-[var(--footer-bg)] text-[var(--footer-text)] border-t border-[var(--border)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-400 flex items-center justify-center text-white shadow-md">
                <BookOpen className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <span className="text-xl font-bold font-display text-white tracking-tight">
                Read<span className="text-amber-500">Shelf</span>
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-stone-300 dark:text-slate-400 max-w-sm leading-relaxed">
              ReadShelf is a peer-to-peer sustainable book marketplace in India connecting readers, collectors, and bookstores. Give pre-loved books a continuous journey while saving up to 70% off retail prices.
            </p>

            <div className="space-y-1.5 pt-2 text-xs text-stone-300 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Protected Escrow Payments & 7-Day Return Window</span>
              </div>
              <p className="text-[11px] text-stone-400">
                Grievance Officer: {siteConfig.business.grievanceOfficer.name} ({siteConfig.business.grievanceOfficer.email})
              </p>
            </div>
          </div>

          {/* Marketplace Navigation */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Marketplace
            </h3>
            <ul className="space-y-2 text-xs text-stone-300 dark:text-slate-400">
              <li>
                <Link href="/books" className="hover:text-amber-400 transition-colors">
                  Browse All Books
                </Link>
              </li>
              <li>
                <Link href="/category/fiction" className="hover:text-amber-400 transition-colors">
                  Fiction & Novels
                </Link>
              </li>
              <li>
                <Link href="/category/self-help" className="hover:text-amber-400 transition-colors">
                  Self-Help & Mindset
                </Link>
              </li>
              <li>
                <Link href="/category/finance" className="hover:text-amber-400 transition-colors">
                  Finance & Business
                </Link>
              </li>
              <li>
                <Link href="/sell" className="text-amber-400 font-bold hover:underline transition-colors">
                  + Sell a Book Today
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust, Safety & Legal (Phase 0 Bug #17 Fix) */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Safety & Policies
            </h3>
            <ul className="space-y-2 text-xs text-stone-300 dark:text-slate-400">
              <li>
                <Link href="/buyer-protection" className="hover:text-amber-400 transition-colors">
                  Buyer Protection Guarantee
                </Link>
              </li>
              <li>
                <Link href="/seller-agreement" className="hover:text-amber-400 transition-colors">
                  Seller Agreement & Code of Conduct
                </Link>
              </li>
              <li>
                <Link href="/listing-policy" className="hover:text-amber-400 transition-colors">
                  Prohibited Items & Anti-Piracy Policy
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="hover:text-amber-400 transition-colors">
                  Shipping & Courier Guidelines
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-amber-400 transition-colors">
                  Refund & Cancellation Policy
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-amber-400 transition-colors">
                  Privacy Policy (DPDP Act 2023)
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-amber-400 transition-colors">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscribe */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Rare Book Drops & Deals
            </h3>
            <p className="text-xs text-stone-300 dark:text-slate-400 leading-relaxed">
              Get weekly alerts on verified pre-loved books, signed first editions, and exclusive reader discounts.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address for newsletter
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" aria-hidden="true" />
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full pl-9 pr-3 py-2.5 text-xs bg-stone-800 text-white rounded-xl border border-stone-700 placeholder-stone-400 focus:outline-none focus:border-amber-500"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
              >
                <span>Subscribe to Book Drops</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </form>

            {subscribed && (
              <p className="text-xs text-emerald-400 font-medium animate-fade-in" role="alert">
                ✓ You're on the list! Welcome to the ReadShelf community.
              </p>
            )}

            <div className="pt-2 text-[11px] text-stone-400">
              <Link href="/about" className="hover:underline mr-3">About Us</Link>
              <Link href="/contact" className="hover:underline mr-3">Contact Support</Link>
              <Link href="/faq" className="hover:underline">FAQ</Link>
            </div>
          </div>

        </div>

        {/* Bottom copyright (Phase 0 Bug #18 Fix: Dynamic year) */}
        <div className="mt-12 pt-8 border-t border-stone-800 text-xs text-stone-400 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {currentYear} {siteConfig.business.legalEntityName}. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-current inline" aria-hidden="true" />
            <span>for book lovers across India.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
