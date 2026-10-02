import React from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, LayoutGrid, List, CheckCircle, RotateCcw } from 'lucide-react';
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
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-stone-200 dark:border-slate-800 p-4 shadow-sm mb-6 space-y-3">
      
      {/* Top Row: Search & View Toggle */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        
        {/* Search input with clear button */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search books, authors, or keywords..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-stone-50 dark:bg-slate-800/80 rounded-xl border border-stone-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
            >
              Clear
            </button>
          )}
        </div>

        {/* Sort & View Controls */}
        <div className="flex items-center gap-2.5 justify-between sm:justify-end">
          
          {/* Sort Dropdown */}
          <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
            <ArrowUpDown className="w-3.5 h-3.5 text-stone-400 hidden sm:inline" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 text-xs sm:text-sm bg-stone-50 dark:bg-slate-800 rounded-xl border border-stone-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-amber-500 cursor-pointer"
            >
              <option value="featured">Featured First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>

          {/* Grid vs List View toggle */}
          <div className="flex items-center p-1 bg-stone-100 dark:bg-slate-800 rounded-xl border border-stone-200 dark:border-slate-700">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-slate-700 text-amber-600 dark:text-amber-400 shadow-sm'
                  : 'text-stone-400 hover:text-stone-700 dark:hover:text-stone-200'
              }`}
              title="Grid View"
              aria-label="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-slate-700 text-amber-600 dark:text-amber-400 shadow-sm'
                  : 'text-stone-400 hover:text-stone-700 dark:hover:text-stone-200'
              }`}
              title="List View"
              aria-label="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      {/* Bottom Row: Condition, Price Filter, and Checkboxes */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-100 dark:border-slate-800/80 text-xs">
        
        <div className="flex flex-wrap items-center gap-2">
          
          {/* Condition Dropdown / Quick Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-stone-400 font-medium">Condition:</span>
            <select
              value={selectedCondition}
              onChange={(e) => setSelectedCondition(e.target.value)}
              className="px-2.5 py-1.5 bg-stone-50 dark:bg-slate-800 rounded-lg border border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium focus:outline-none focus:border-amber-500 cursor-pointer"
            >
              {CONDITIONS.map(cond => (
                <option key={cond.id} value={cond.id}>{cond.label}</option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div className="flex items-center gap-1.5">
            <span className="text-stone-400 font-medium">Price:</span>
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="px-2.5 py-1.5 bg-stone-50 dark:bg-slate-800 rounded-lg border border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium focus:outline-none focus:border-amber-500 cursor-pointer"
            >
              <option value="all">Any Price</option>
              <option value="under-10">Under $10</option>
              <option value="10-15">$10 to $15</option>
              <option value="over-15">Over $15</option>
            </select>
          </div>

          {/* Verified sellers filter checkbox */}
          <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-stone-50 dark:bg-slate-800 rounded-lg border border-stone-200 dark:border-slate-700 cursor-pointer select-none text-slate-700 dark:text-slate-300 hover:border-amber-400">
            <input
              type="checkbox"
              checked={verifiedOnly}
              onChange={(e) => setVerifiedOnly(e.target.checked)}
              className="w-3.5 h-3.5 text-amber-600 rounded focus:ring-amber-500 border-stone-300"
            />
            <span className="flex items-center gap-1 font-medium">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
              Verified Sellers Only
            </span>
          </label>

        </div>

        {/* Results Count & Reset Button */}
        <div className="flex items-center gap-3 ml-auto">
          <span className="text-stone-500 dark:text-slate-400 font-medium">
            Showing <strong className="text-slate-800 dark:text-white">{totalResults}</strong> {totalResults === 1 ? 'book' : 'books'}
          </span>

          {isFiltered && (
            <button
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 hover:underline font-semibold"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

      </div>

    </div>
  );
}
