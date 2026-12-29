import React from 'react';
import { CloseIcon, LockIcon } from './icons';

export default function PrivacyModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] flex flex-col bg-[var(--rs-color-surface)] border border-[var(--rs-color-border)] rounded-lg overflow-hidden text-[var(--rs-color-text)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--rs-color-border)] bg-[var(--rs-color-surface-soft)]">
          <div className="flex items-center gap-2.5">
            <LockIcon size={20} className="text-[var(--rs-color-primary)]" />
            <div>
              <h2 id="privacy-modal-title" className="font-display text-xl font-bold text-[var(--rs-color-text)]">
                Privacy Policy
              </h2>
              <p className="text-xs text-[var(--rs-color-text-muted)]">
                Transparent data practices. Last updated: November 2026
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[var(--rs-color-text-muted)] hover:text-[var(--rs-color-text)] border border-transparent hover:border-[var(--rs-color-border)] rounded"
            aria-label="Close dialog"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm leading-relaxed text-[var(--rs-color-text)]">
          <section className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[var(--rs-color-text)]">
              1. Information We Collect
            </h3>
            <p className="text-[var(--rs-color-text-muted)]">
              ReadShelf collects essential data required to maintain secure marketplace transactions:
            </p>
            <ul className="space-y-1.5 pl-4 border-l border-[var(--rs-color-border)] text-[var(--rs-color-text-muted)]">
              <li><strong className="text-[var(--rs-color-text)]">Account Credentials:</strong> Name, verified email, and hashed password.</li>
              <li><strong className="text-[var(--rs-color-text)]">Shipping and Order Details:</strong> Delivery addresses, postal codes, and order records.</li>
              <li><strong className="text-[var(--rs-color-text)]">Local Preferences:</strong> Saved items, active carts, and interface theme stored in local device storage.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[var(--rs-color-text)]">
              2. How We Use and Safeguard Data
            </h3>
            <p className="text-[var(--rs-color-text-muted)]">
              Your data is solely utilized to process book purchases, coordinate delivery between verified members, prevent fraud, and fulfill statutory tax documentation. We never sell, lease, or monetize personal contact information to third-party advertisers.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[var(--rs-color-text)]">
              3. Payment Security
            </h3>
            <p className="text-[var(--rs-color-text-muted)]">
              Credit card numbers, bank credentials, and sensitive payment instruments are never stored on ReadShelf servers. Payment tokens are transmitted directly to PCI-DSS Level 1 certified gateways.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[var(--rs-color-text)]">
              4. Cookies and Local Storage
            </h3>
            <p className="text-[var(--rs-color-text-muted)]">
              We prioritize privacy by using minimal functional local storage strictly to persist your session, saved books, and dark/light preference across visits.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[var(--rs-color-text)]">
              5. User Rights and Data Deletion
            </h3>
            <p className="text-[var(--rs-color-text-muted)]">
              Every user holds the right to inspect, export, or permanently purge their profile data and transaction history at any time through their account dashboard or by contacting privacy@readshelf.org.
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-[var(--rs-color-border)] bg-[var(--rs-color-surface-soft)]">
          <span className="text-xs text-[var(--rs-color-text-muted)]">ReadShelf Trust and Security</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[var(--rs-color-primary)] hover:bg-[var(--rs-color-primary-dark)] text-white font-semibold text-xs rounded transition-colors"
          >
            Acknowledge
          </button>
        </div>
      </div>
    </div>
  );
}

