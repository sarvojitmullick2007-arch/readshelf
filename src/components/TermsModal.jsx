import React from 'react';
import { CloseIcon, ShieldCheckIcon } from './icons';

export default function TermsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="terms-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] flex flex-col bg-[var(--rs-color-surface)] border border-[var(--rs-color-border)] rounded-lg overflow-hidden text-[var(--rs-color-text)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--rs-color-border)] bg-[var(--rs-color-surface-soft)]">
          <div className="flex items-center gap-2.5">
            <ShieldCheckIcon size={20} className="text-[var(--rs-color-primary)]" />
            <div>
              <h2 id="terms-modal-title" className="font-display text-xl font-bold text-[var(--rs-color-text)]">
                Terms of Service
              </h2>
              <p className="text-xs text-[var(--rs-color-text-muted)]">
                Effective date: November 2026. Version 2.4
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
              1. Overview and Community Mission
            </h3>
            <p className="text-[var(--rs-color-text-muted)]">
              ReadShelf is a peer-to-peer sustainable book exchange platform. By creating an account, browsing listings, buying, or listing items for sale, you agree to comply with these terms, community standards, and applicable local commerce laws.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[var(--rs-color-text)]">
              2. Listing Accuracy and Condition Standards
            </h3>
            <p className="text-[var(--rs-color-text-muted)]">
              Sellers are required to describe book conditions accurately according to the ReadShelf Standard:
            </p>
            <ul className="space-y-1.5 pl-4 border-l border-[var(--rs-color-border)] text-[var(--rs-color-text-muted)]">
              <li><strong className="text-[var(--rs-color-text)]">Brand New:</strong> Unread, intact publisher binding, zero markings or shelf wear.</li>
              <li><strong className="text-[var(--rs-color-text)]">Like New:</strong> Appears unread; cover and dust jacket pristine with intact spine.</li>
              <li><strong className="text-[var(--rs-color-text)]">Very Good:</strong> Minimal reading signs; pages clean without heavy annotations or tears.</li>
              <li><strong className="text-[var(--rs-color-text)]">Good:</strong> Solid reading copy; may include moderate shelf wear, owner inscriptions, or neat highlights.</li>
            </ul>
            <p className="text-xs text-[var(--rs-color-text-muted)]">
              Counterfeit books, pirated digital files, and advance review copies prohibited from resale may not be listed.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[var(--rs-color-text)]">
              3. Buyer Protection and Escrow Payouts
            </h3>
            <p className="text-[var(--rs-color-text-muted)]">
              When a buyer purchases a book, funds are held securely until the shipment is confirmed delivered and inspected within 48 hours. If the book differs substantially from the seller description, buyers qualify for a full refund or return shipping coverage.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[var(--rs-color-text)]">
              4. Shipping and Fulfillment Timelines
            </h3>
            <p className="text-[var(--rs-color-text-muted)]">
              Sellers must dispatch confirmed orders within three business days using an approved courier with traceable tracking numbers. Failure to ship within five business days triggers automatic order cancellation and full buyer reimbursement.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[var(--rs-color-text)]">
              5. Dispute Resolution
            </h3>
            <p className="text-[var(--rs-color-text-muted)]">
              Parties agree to first seek mutual resolution via the ReadShelf Resolution Center. In the event of an unresolvable dispute, ReadShelf mediation acts as binding arbitration for transaction settlements.
            </p>
          </section>

          <section className="p-3.5 bg-[var(--rs-color-surface-soft)] border border-[var(--rs-color-border)] rounded text-xs text-[var(--rs-color-text-muted)]">
            <strong className="text-[var(--rs-color-text)]">Note for verification:</strong> Please review specific statutory return policies for your regional jurisdiction. ReadShelf facilitates direct buyer-seller transactions under applicable intermediary guidelines.
          </section>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-[var(--rs-color-border)] bg-[var(--rs-color-surface-soft)]">
          <span className="text-xs text-[var(--rs-color-text-muted)]">ReadShelf Legal Team</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[var(--rs-color-primary)] hover:bg-[var(--rs-color-primary-dark)] text-white font-semibold text-xs rounded transition-colors"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
