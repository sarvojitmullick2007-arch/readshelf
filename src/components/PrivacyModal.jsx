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
        className="relative w-full max-w-2xl max-h-[85vh] flex flex-col bg-[#faf8f5] dark:bg-[#15181d] border border-[#ded7c8] dark:border-[#2c333d] rounded-lg overflow-hidden text-[#1c1917] dark:text-[#f4f2ed]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#ded7c8] dark:border-[#2c333d] bg-[#f4f0e8] dark:bg-[#181b20]">
          <div className="flex items-center gap-2.5">
            <LockIcon size={20} className="text-[#b45309]" />
            <div>
              <h2 id="privacy-modal-title" className="font-display text-xl font-bold">
                Privacy Policy
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Transparent data practices. Last updated: November 2026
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
              1. Information We Collect
            </h3>
            <p>
              ReadShelf collects essential data required to maintain secure marketplace transactions:
            </p>
            <ul className="space-y-1.5 pl-4 border-l border-[#ded7c8] dark:border-[#2c333d]">
              <li><strong>Account Credentials:</strong> Name, verified email, and hashed password.</li>
              <li><strong>Shipping and Order Details:</strong> Delivery addresses, postal codes, and order records.</li>
              <li><strong>Local Preferences:</strong> Saved items, active carts, and interface theme stored in local device storage.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[#1c1917] dark:text-[#f4f2ed]">
              2. How We Use and Safeguard Data
            </h3>
            <p>
              Your data is solely utilized to process book purchases, coordinate delivery between verified members, prevent fraud, and fulfill statutory tax documentation. We never sell, lease, or monetize personal contact information to third-party advertisers.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[#1c1917] dark:text-[#f4f2ed]">
              3. Payment Security
            </h3>
            <p>
              Credit card numbers, bank credentials, and sensitive payment instruments are never stored on ReadShelf servers. Payment tokens are transmitted directly to PCI-DSS Level 1 certified gateways.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[#1c1917] dark:text-[#f4f2ed]">
              4. Cookies and Local Storage
            </h3>
            <p>
              We prioritize privacy by using minimal functional local storage strictly to persist your session, saved books, and dark/light preference across visits.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[#1c1917] dark:text-[#f4f2ed]">
              5. User Rights and Data Deletion
            </h3>
            <p>
              Every user holds the right to inspect, export, or permanently purge their profile data and transaction history at any time through their account dashboard or by contacting privacy@readshelf.org.
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-[#ded7c8] dark:border-[#2c333d] bg-[#f4f0e8] dark:bg-[#181b20]">
          <span className="text-xs text-stone-500">ReadShelf Trust and Security</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#b45309] hover:bg-[#92400e] text-[#faf8f5] font-semibold text-xs rounded"
          >
            Acknowledge
          </button>
        </div>
      </div>
    </div>
  );
}

