import React, { useState } from 'react';
import { RefreshCwIcon } from './icons';

export default function HowItWorks({ onSellClick, onBrowseClick }) {
  const [activeTab, setActiveTab] = useState('buy');

  const buyerSteps = [
    {
      step: '01',
      title: 'Inspect Physical Condition Notes & Photos',
      desc: 'Sellers disclose honest spine wear, binding status, and page annotations before you order. What you see is what lands on your doorstep.',
      highlight: 'Standardized 4-tier grading'
    },
    {
      step: '02',
      title: 'Safe Escrow-Protected Checkout',
      desc: 'Your payment is placed into escrow. Funds are only transferred to the seller after you receive the parcel and verify it matches the listing.',
      highlight: '48-hour inspection guarantee'
    },
    {
      step: '03',
      title: 'Tracked Direct Courier or Local Meetup',
      desc: 'Sellers receive a prepaid shipping label and dispatch within two business days. Real-time courier waybill tracking keeps you updated.',
      highlight: 'Prepaid insured transit'
    },
    {
      step: '04',
      title: 'Keep, Gift, or Re-Circulate',
      desc: 'Once you finish reading, re-list the book back to the community shelf with a single click using pre-filled ISBN metadata.',
      highlight: 'Continuous circular reading'
    }
  ];

  const sellerSteps = [
    {
      step: '01',
      title: 'Instant ISBN Title Lookup',
      desc: 'Enter any 10 or 13-digit ISBN to automatically populate the title, author, edition format, and publisher reference information.',
      highlight: 'Listed in under 60 seconds'
    },
    {
      step: '02',
      title: 'Set Your Own Asking Price',
      desc: 'Review market guidance based on recent sales, select the physical condition tier, and set your own reserve price.',
      highlight: 'Zero upfront listing fees'
    },
    {
      step: '03',
      title: 'Download Prepaid Shipping Waybill',
      desc: 'When a reader purchases your book, download your subsidized carrier label, package the book securely, and drop it off.',
      highlight: 'Prepaid parcel logistics'
    },
    {
      step: '04',
      title: 'Direct Bank Settlement',
      desc: 'Payouts clear automatically to your bank account as soon as the carrier confirms delivery or the 48-hour buyer window elapses.',
      highlight: 'Prompt account settlement'
    }
  ];

  const activeSteps = activeTab === 'buy' ? buyerSteps : sellerSteps;

  return (
    <section id="how-it-works" className="py-14 sm:py-20 border-b border-[#ded7c8] dark:border-[#2c333d] bg-[#faf8f5] dark:bg-[#121417]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-left max-w-2xl space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#ede8dd] dark:bg-[#1f242c] text-stone-700 dark:text-stone-300 text-xs font-semibold uppercase tracking-wider">
            <RefreshCwIcon size={13} className="text-[#b45309]" />
            <span>HOW IT WORKS</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#1c1917] dark:text-[#f4f2ed]">
            Simple, Transparent Book Exchange
          </h2>

          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
            ReadShelf connects readers directly with readers: honest condition disclosures, protected payments, and zero middleman markups.
          </p>

          {/* Buy vs Sell Tab Toggle */}
          <div className="inline-flex p-1 rounded bg-[#ede8dd] dark:bg-[#1f242c] border border-[#ded7c8] dark:border-[#2c333d] mt-2">
            <button
              type="button"
              onClick={() => setActiveTab('buy')}
              className={`px-4 py-1.5 rounded text-xs font-semibold ${
                activeTab === 'buy'
                  ? 'bg-[#b45309] text-[#faf8f5]'
                  : 'text-stone-700 dark:text-stone-300 hover:text-stone-900'
              }`}
            >
              Buying from Readers
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('sell')}
              className={`px-4 py-1.5 rounded text-xs font-semibold ${
                activeTab === 'sell'
                  ? 'bg-[#b45309] text-[#faf8f5]'
                  : 'text-stone-700 dark:text-stone-300 hover:text-stone-900'
              }`}
            >
              Selling Your Copies
            </button>
          </div>
        </div>

        {/* 4 Steps in a 2x2 Grid (Strict Rule 6: No three feature cards in a row) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {activeSteps.map((item) => (
            <div
              key={item.step}
              className="bg-[#f5f2eb] dark:bg-[#181b20] rounded-lg border border-[#ded7c8] dark:border-[#2c333d] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3 border-b border-[#ded7c8] dark:border-[#2c333d] pb-2">
                  <span className="font-mono text-xs font-bold text-[#b45309]">
                    Step {item.step}
                  </span>
                  <span className="text-[11px] text-stone-500 font-medium">
                    {item.highlight}
                  </span>
                </div>

                <h3 className="font-display font-bold text-base text-[#1c1917] dark:text-[#f4f2ed] mb-2">
                  {item.title}
                </h3>

                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#ded7c8] dark:border-[#2c333d] flex items-center justify-between text-[11px] text-stone-500">
                <span>Community Verified</span>
                <span className="text-[#b45309] font-semibold">100% Guaranteed</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Bar */}
        <div className="mt-8 p-4 bg-[#ede8dd] dark:bg-[#181b20] rounded-lg border border-[#ded7c8] dark:border-[#2c333d] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-stone-700 dark:text-stone-300">
            Questions regarding parcel packaging or return shipping? Review our buyer guarantee.
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onBrowseClick}
              className="px-4 py-2 rounded text-xs font-semibold bg-[#faf8f5] dark:bg-[#20252c] text-[#1c1917] dark:text-[#f4f2ed] border border-[#ded7c8] dark:border-[#2c333d]"
            >
              Browse Catalog
            </button>
            <button
              type="button"
              onClick={onSellClick}
              className="px-4 py-2 rounded text-xs font-semibold bg-[#b45309] hover:bg-[#92400e] text-[#faf8f5]"
            >
              List a Book
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
