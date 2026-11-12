import React from 'react';
import { PlusCircleIcon, BookOpenIcon, CoinsIcon, ArrowRightIcon } from './icons';

export default function SellBannerCTA({ onSellClick, onBrowseClick }) {
  return (
    <section className="py-12 bg-[#faf8f5] dark:bg-[#121417]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-lg bg-[#78350f] dark:bg-[#1a1e24] border border-[#92400e] dark:border-[#2c333d] text-[#faf8f5] p-8 sm:p-12 overflow-hidden">
          
          <div className="relative z-10 max-w-2xl space-y-4">
            
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#92400e] dark:bg-[#20252c] text-[#fde68a] text-xs font-semibold uppercase tracking-wider">
              <CoinsIcon size={14} />
              <span>SELL FROM YOUR SHELF</span>
            </div>

            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#faf8f5] leading-tight">
              Turn your finished reads into bookshelf space.
            </h2>

            <p className="text-xs sm:text-sm text-stone-200 leading-relaxed font-normal">
              List any volume in under 60 seconds with our instant ISBN catalog lookup. Enjoy zero upfront listing fees, prepaid downloadable shipping waybills, and protected payouts as soon as your book arrives safely.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onSellClick}
                className="px-5 py-2.5 rounded bg-[#faf8f5] text-[#1c1917] hover:bg-[#ede8dd] font-semibold text-xs uppercase tracking-wider flex items-center gap-2"
              >
                <PlusCircleIcon size={14} className="text-[#b45309]" />
                <span>List Your Books</span>
              </button>

              <button
                type="button"
                onClick={onBrowseClick}
                className="px-5 py-2.5 rounded bg-[#92400e]/70 dark:bg-[#2c333d] hover:bg-[#92400e] text-[#faf8f5] border border-white/20 font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5"
              >
                <span>Browse Marketplace</span>
                <ArrowRightIcon size={14} />
              </button>
            </div>

          </div>

          {/* Right architectural badge container */}
          <div className="hidden lg:flex absolute right-12 top-1/2 -translate-y-1/2 items-center justify-center">
            <div className="w-36 h-36 rounded border border-white/20 bg-black/20 flex flex-col items-center justify-center p-4 text-center">
              <BookOpenIcon size={32} className="text-[#fde68a] mb-2" />
              <span className="text-[10px] uppercase font-bold tracking-wider text-stone-200">
                Escrow Protected
              </span>
              <span className="text-xs font-extrabold text-[#faf8f5] mt-0.5">
                100% Guaranteed
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
