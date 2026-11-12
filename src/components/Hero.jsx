import React from 'react';
import { SearchIcon, PlusCircleIcon, ArrowRightIcon, ShieldCheckIcon } from './icons';
import { formatPrice } from '../utils/currency';

export default function Hero({ 
  searchQuery, 
  setSearchQuery, 
  onSearchSubmit, 
  onExploreClick, 
  onSellClick,
  onBookClick,
  featuredBooks = []
}) {
  const previewBooks = featuredBooks.slice(0, 3);

  return (
    <section className="relative pt-10 pb-16 sm:pt-16 sm:pb-20 border-b border-[#ded7c8] dark:border-[#2c333d] bg-[#faf8f5] dark:bg-[#121417]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Hero Editorial Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-[#1c1917] dark:text-[#f4f2ed] leading-[1.12]">
              Give books a second chapter: buy, sell, and circulate.
            </h1>

            <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 max-w-2xl font-normal leading-relaxed">
              Connect directly with verified readers to exchange pre-read and rare editions. Save up to 70% off retail pricing, inspect detailed condition reports, or list your copies with protected escrow delivery.
            </p>

            {/* Quick Hero Search Input */}
            <form 
              onSubmit={(e) => { e.preventDefault(); onSearchSubmit(); }}
              className="max-w-xl"
            >
              <div className="relative flex items-center rounded bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d] p-1.5 focus-within:border-[#b45309]">
                <SearchIcon size={18} className="ml-2.5 text-stone-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, author, or genre (e.g. Atomic Habits, Fiction)..."
                  className="w-full bg-transparent px-3 py-1.5 text-sm text-[#1c1917] dark:text-[#f4f2ed] placeholder-stone-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-[#b45309] hover:bg-[#92400e] text-[#faf8f5] font-semibold text-xs tracking-wide shrink-0"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#1c1917] hover:bg-[#2c2724] dark:bg-[#f4f2ed] dark:text-[#121417] dark:hover:bg-[#ded7c8] text-[#faf8f5] font-semibold text-xs uppercase tracking-wider"
              >
                <span>Browse Inventory</span>
                <ArrowRightIcon size={14} />
              </button>

              <button
                type="button"
                onClick={onSellClick}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#ede8dd] hover:bg-[#ded7c8] dark:bg-[#1f242c] dark:hover:bg-[#2c333d] border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] font-semibold text-xs uppercase tracking-wider"
              >
                <PlusCircleIcon size={14} />
                <span>List Your Books</span>
              </button>
            </div>

            {/* Human Community Guarantees (Replaces formulaic vanity counters) */}
            <div className="pt-6 border-t border-[#ded7c8] dark:border-[#2c333d] max-w-xl">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="flex items-start gap-2">
                  <ShieldCheckIcon size={15} className="text-[#b45309] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#1c1917] dark:text-[#f4f2ed] font-semibold">Escrow Protection</strong>
                    <span className="text-stone-500 text-[11px]">Funds released only after arrival</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-4 h-4 rounded bg-[#ede8dd] dark:bg-[#20252c] text-[#78350f] text-[9px] font-bold flex items-center justify-center shrink-0 mt-0.5">48</div>
                  <div>
                    <strong className="block text-[#1c1917] dark:text-[#f4f2ed] font-semibold">Inspection Window</strong>
                    <span className="text-stone-500 text-[11px]">48h to verify book condition</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-4 h-4 rounded bg-[#ede8dd] dark:bg-[#20252c] text-[#78350f] text-[9px] font-bold flex items-center justify-center shrink-0 mt-0.5">&bull;</div>
                  <div>
                    <strong className="block text-[#1c1917] dark:text-[#f4f2ed] font-semibold">0% Listing Fees</strong>
                    <span className="text-stone-500 text-[11px]">Prepaid shipping waybills</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Curated Shelf Display with Real Jacket Artwork */}
          <div className="lg:col-span-5">
            <div className="bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d] rounded-lg p-5 space-y-4">
              
              <div className="flex items-center justify-between border-b border-[#ded7c8] dark:border-[#2c333d] pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                  Curated Catalog Selection
                </span>
                <span className="text-[11px] text-[#b45309] font-medium">
                  Verified Reader Listings
                </span>
              </div>

              {/* 3 Previews listed as clean architectural rows */}
              <div className="space-y-3">
                {previewBooks.map((book) => {
                  const coverUrl = book.coverImage || (book.isbn ? `https://covers.openlibrary.org/b/isbn/${book.isbn.replace(/[^0-9]/g, '')}-M.jpg` : null);
                  return (
                    <div
                      key={book.id}
                      onClick={() => onBookClick(book)}
                      className="p-3 bg-[#faf8f5] dark:bg-[#15181d] border border-[#ded7c8] dark:border-[#2c333d] hover:border-[#b45309] dark:hover:border-[#b45309] rounded cursor-pointer flex items-center justify-between gap-3 text-left"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter') onBookClick(book); }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-11 h-15 rounded-sm ${book.cover?.bgColor || 'bg-[#78350f]'} shrink-0 overflow-hidden border border-[#ded7c8] dark:border-[#2c333d]`}>
                          {coverUrl ? (
                            <img
                              src={coverUrl}
                              alt={book.title}
                              className="w-full h-full object-cover"
                              loading="lazy"
                              onError={(e) => { e.currentTarget.style.display = 'none'; }}
                            />
                          ) : null}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display font-semibold text-sm text-[#1c1917] dark:text-[#f4f2ed] truncate">
                            {book.title}
                          </h3>
                          <p className="text-xs text-stone-500 truncate">
                            {book.author} &bull; {book.genre}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] px-1.5 py-0.2 bg-[#ede8dd] dark:bg-[#1f242c] text-stone-700 dark:text-stone-300 rounded font-medium">
                              {book.condition}
                            </span>
                            <span className="text-[10px] text-stone-500">
                              {book.seller?.location}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="font-semibold text-sm text-[#1c1917] dark:text-[#f4f2ed]">
                          {formatPrice(book.price)}
                        </div>
                        <div className="text-[10px] text-stone-400 line-through">
                          {formatPrice(book.originalPrice)}
                        </div>
                        <span className="inline-block mt-1 text-[10px] text-[#b45309] font-medium">
                          Inspect &rarr;
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 text-center text-xs text-stone-500">
                Click any title to inspect physical condition notes, photos, and seller disclosure.
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
