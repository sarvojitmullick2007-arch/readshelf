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
        className="relative w-full max-w-2xl max-h-[85vh] flex flex-col bg-[#faf8f5] dark:bg-[#15181d] border border-[#ded7c8] dark:border-[#2c333d] rounded-lg overflow-hidden text-[#1c1917] dark:text-[#f4f2ed]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#ded7c8] dark:border-[#2c333d] bg-[#f4f0e8] dark:bg-[#181b20]">
          <div className="flex items-center gap-2.5">
            <ShieldCheckIcon size={20} className="text-[#b45309]" />
            <div>
              <h2 id="terms-modal-title" className="font-display text-xl font-bold">
                Terms of Service
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Effective date: November 2026. Version 2.4
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white border border-transparent hover:border-[#ded7c8] dark:hover:border-[#2c333d] rounded"
            aria-label="Close dialog"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
          <section className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[#1c1917] dark:text-[#f4f2ed]">
              1. Overview and Community Mission
            </h3>
            <p>
              ReadShelf is a peer-to-peer sustainable book exchange platform. By creating an account, browsing listings, buying, or listing items for sale, you agree to comply with these terms, community standards, and applicable local commerce laws.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[#1c1917] dark:text-[#f4f2ed]">
              2. Listing Accuracy and Condition Standards
            </h3>
            <p>
              Sellers are required to describe book conditions accurately according to the ReadShelf Standard:
            </p>
            <ul className="space-y-1.5 pl-4 border-l border-[#ded7c8] dark:border-[#2c333d]">
              <li><strong>Brand New:</strong> Unread, intact publisher binding, zero markings or shelf wear.</li>
              <li><strong>Like New:</strong> Appears unread; cover and dust jacket pristine with intact spine.</li>
              <li><strong>Very Good:</strong> Minimal reading signs; pages clean without heavy annotations or tears.</li>
              <li><strong>Good:</strong> Solid reading copy; may include moderate shelf wear, owner inscriptions, or neat highlights.</li>
            </ul>
            <p className="text-xs text-stone-500">
              Counterfeit books, pirated digital files, and advance review copies prohibited from resale may not be listed.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[#1c1917] dark:text-[#f4f2ed]">
              3. Buyer Protection and Escrow Payouts
            </h3>
            <p>
              When a buyer purchases a book, funds are held securely until the shipment is confirmed delivered and inspected within 48 hours. If the book differs substantially from the seller description, buyers qualify for a full refund or return shipping coverage.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[#1c1917] dark:text-[#f4f2ed]">
              4. Shipping and Fulfillment Timelines
            </h3>
            <p>
              Sellers must dispatch confirmed orders within three business days using an approved courier with traceable tracking numbers. Failure to ship within five business days triggers automatic order cancellation and full buyer reimbursement.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[#1c1917] dark:text-[#f4f2ed]">
              5. Dispute Resolution
            </h3>
            <p>
              Parties agree to first seek mutual resolution via the ReadShelf Resolution Center. In the event of an unresolvable dispute, ReadShelf mediation acts as binding arbitration for transaction settlements.
            </p>
          </section>

          <section className="p-3.5 bg-[#ede8dd] dark:bg-[#1a1e24] border border-[#ded7c8] dark:border-[#2c333d] rounded text-xs text-stone-600 dark:text-stone-400">
            <strong>Note for verification:</strong> Please review specific statutory return policies for your regional jurisdiction. ReadShelf facilitates direct buyer-seller transactions under applicable intermediary guidelines.
          </section>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-[#ded7c8] dark:border-[#2c333d] bg-[#f4f0e8] dark:bg-[#181b20]">
          <span className="text-xs text-stone-500">ReadShelf Legal Team</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#b45309] hover:bg-[#92400e] text-[#faf8f5] font-semibold text-xs rounded"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
