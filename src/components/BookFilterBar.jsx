import React from 'react';
import { 
  SearchIcon, 
  ArrowUpDownIcon, 
  LayoutGridIcon, 
  ListIcon, 
  CheckCircleIcon, 
  RotateCcwIcon 
} from './icons';
import { CONDITIONS } from '../data/initialBooks';

export default function BookFilterBar({
  searchQuery,
  setSearchQuery,
  selectedCondition,
  setSelectedCondition,
  priceRange,
  setPriceRange,
  sortBy,
  setSortBy,
  verifiedOnly,
  setVerifiedOnly,
  viewMode,
  setViewMode,
  totalResults,
  onResetFilters,
  isFiltered
}) {
  return (
    <div className="bg-[#faf8f5] dark:bg-[#181b20] rounded border border-[#ded7c8] dark:border-[#2c333d] p-4 mb-6 space-y-3">
      
      {/* Top Row: Search & View Toggle */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        
        {/* Search input with clear button */}
        <div className="relative flex-1">
          <SearchIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search catalog by title, author, or keywords..."
            className="w-full pl-9 pr-14 py-2 text-xs sm:text-sm bg-[#f5f2eb] dark:bg-[#121417] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] placeholder-stone-400 focus:outline-none focus:border-[#b45309]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
            >
              Clear
            </button>
          )}
        </div>

        {/* Sort & View Controls */}
        <div className="flex items-center gap-2 justify-between sm:justify-end">
          
          {/* Sort Dropdown */}
          <div className="flex items-center gap-1.5 text-xs text-stone-600 dark:text-stone-300">
            <ArrowUpDownIcon size={14} className="text-stone-400 hidden sm:inline" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-2.5 py-2 text-xs bg-[#f5f2eb] dark:bg-[#121417] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309] cursor-pointer"
            >
              <option value="featured">Featured First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>

          {/* Grid vs List View toggle */}
          <div className="flex items-center p-0.5 bg-[#ede8dd] dark:bg-[#121417] rounded border border-[#ded7c8] dark:border-[#2c333d]">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[#faf8f5] dark:bg-[#20252c] text-[#b45309]'
                  : 'text-stone-400 hover:text-stone-700 dark:hover:text-stone-200'
              }`}
              title="Grid View"
              aria-label="Grid View"
            >
              <LayoutGridIcon size={15} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'list'
                  ? 'bg-[#faf8f5] dark:bg-[#20252c] text-[#b45309]'
                  : 'text-stone-400 hover:text-stone-700 dark:hover:text-stone-200'
              }`}
              title="List View"
              aria-label="List View"
            >
              <ListIcon size={15} />
            </button>
          </div>

        </div>

      </div>

      {/* Bottom Row: Condition, Price Filter, and Checkboxes */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-[#ded7c8] dark:border-[#2c333d] text-xs">
        
        <div className="flex flex-wrap items-center gap-2.5">
          
          {/* Condition Dropdown */}
          <div className="flex items-center gap-1.5">
            <span className="text-stone-500 font-medium">Condition:</span>
            <select
              value={selectedCondition}
              onChange={(e) => setSelectedCondition(e.target.value)}
              className="px-2.5 py-1.5 bg-[#f5f2eb] dark:bg-[#121417] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309] cursor-pointer"
            >
              {CONDITIONS.map(cond => (
                <option key={cond.id} value={cond.id}>{cond.label}</option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div className="flex items-center gap-1.5">
            <span className="text-stone-500 font-medium">Price:</span>
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="px-2.5 py-1.5 bg-[#f5f2eb] dark:bg-[#121417] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309] cursor-pointer"
            >
              <option value="all">Any Price</option>
              <option value="under-10">Under ₹967.80</option>
              <option value="10-15">₹967.80 to ₹1,451.70</option>
              <option value="over-15">Over ₹1,451.70</option>
            </select>
          </div>

          {/* Verified sellers filter checkbox */}
          <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#f5f2eb] dark:bg-[#121417] rounded border border-[#ded7c8] dark:border-[#2c333d] cursor-pointer select-none text-[#1c1917] dark:text-[#f4f2ed] hover:border-stone-400">
            <input
              type="checkbox"
              checked={verifiedOnly}
              onChange={(e) => setVerifiedOnly(e.target.checked)}
              className="accent-[#b45309]"
            />
            <span className="flex items-center gap-1 font-medium">
              <CheckCircleIcon size={14} className="text-emerald-700 dark:text-emerald-400" />
              Verified Sellers Only
            </span>
          </label>

        </div>

        {/* Results Count & Reset Button */}
        <div className="flex items-center gap-3 ml-auto">
          <span className="text-stone-500 font-medium">
            Showing <strong className="text-[#1c1917] dark:text-[#f4f2ed]">{totalResults}</strong> {totalResults === 1 ? 'book' : 'books'}
          </span>

          {isFiltered && (
            <button
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 text-[#b45309] hover:underline font-semibold"
            >
              <RotateCcwIcon size={13} />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

      </div>

    </div>
  );
}
