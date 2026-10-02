"use client";

import React, { useState } from "react";
import { X, Send, MessageSquare, CheckCircle, ShieldAlert } from "lucide-react";
import { CanonicalBook, SellerListing } from "@/types";

interface AskSellerModalProps {
  isOpen: boolean;
  onClose: () => void;
  listing: SellerListing;
  book: CanonicalBook;
}

export default function AskSellerModal({ isOpen, onClose, listing, book }: AskSellerModalProps) {
  const [question, setQuestion] = useState("");
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setQuestion("");
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ask-seller-title"
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-[var(--surface)] text-[var(--text-dark)] border border-[var(--border)] shadow-2xl p-6 overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-4 right-4 p-2 rounded-xl text-[var(--text-muted)] hover:text-[var(--text-dark)] hover:bg-[var(--border)] transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {isSubmitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <CheckCircle className="w-8 h-8" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold font-display">Question Sent!</h3>
              <p className="text-sm text-[var(--text-secondary)] max-w-sm mx-auto">
                Your message has been dispatched to <span className="font-semibold text-[var(--text-dark)]">{listing.seller.displayName}</span>. 
                You will receive a notification and email response within 4-12 hours.
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-xs transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2.5 text-amber-600 dark:text-amber-400">
              <MessageSquare className="w-5 h-5" aria-hidden="true" />
              <h2 id="ask-seller-title" className="text-lg font-bold font-display text-[var(--text-dark)]">
                Ask Seller a Question
              </h2>
            </div>

            <div className="p-3 rounded-xl bg-[var(--surface-muted)] text-xs text-[var(--text-secondary)] space-y-1 border border-[var(--border)]">
              <div>
                <span className="font-bold text-[var(--text-dark)]">Book:</span> {book.title}
              </div>
              <div>
                <span className="font-bold text-[var(--text-dark)]">Seller:</span> {listing.seller.displayName} ({listing.seller.shipFromCity}, {listing.seller.shipFromState})
              </div>
              <div>
                <span className="font-bold text-[var(--text-dark)]">Condition:</span> {listing.condition.replace("_", " ")}
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="buyerName" className="block text-xs font-semibold text-[var(--text-dark)]">
                Your Name
              </label>
              <input
                id="buyerName"
                type="text"
                required
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="e.g. Priya Sharma"
                className="w-full px-3.5 py-2 rounded-xl text-sm border border-[var(--border)] bg-[var(--surface-card)] text-[var(--text-dark)] focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="buyerEmail" className="block text-xs font-semibold text-[var(--text-dark)]">
                Your Email Address
              </label>
              <input
                id="buyerEmail"
                type="email"
                required
                value={buyerEmail}
                onChange={(e) => setBuyerEmail(e.target.value)}
                placeholder="priya@example.com"
                className="w-full px-3.5 py-2 rounded-xl text-sm border border-[var(--border)] bg-[var(--surface-card)] text-[var(--text-dark)] focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="question" className="block text-xs font-semibold text-[var(--text-dark)]">
                Your Question
              </label>
              <textarea
                id="question"
                rows={4}
                required
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask about page markings, binding condition, dispatch speed, or additional photos..."
                className="w-full px-3.5 py-2 rounded-xl text-sm border border-[var(--border)] bg-[var(--surface-card)] text-[var(--text-dark)] focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
              />
            </div>

            <div className="flex items-start gap-2 text-[11px] text-[var(--text-muted)]">
              <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                ReadShelf protects both parties. Never share phone numbers, bank accounts, or pay outside the platform.
              </span>
            </div>

            <div className="pt-2 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-bold border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting || !question.trim()}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white font-bold text-xs shadow-xs transition-colors"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{submitting ? "Sending..." : "Send Question"}</span>
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
