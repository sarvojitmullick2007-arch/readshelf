import React, { useState, useMemo } from 'react';
import { ShieldCheckIcon, ArrowRightIcon, ShoppingBagIcon } from './icons';
import { formatPrice } from '../utils/currency';

export default function ProductDemonstration({ books = [], onOpenBook, onAddToCart }) {
  const [selectedBookId, setSelectedBookId] = useState(() => books[0]?.id || 'book-1');
  const [selectedCondition, setSelectedCondition] = useState('Like New');
  const [hasDustJacket, setHasDustJacket] = useState(true);
  const [hasMarkings, setHasMarkings] = useState(false);
  const [isVerifiedSeller, setIsVerifiedSeller] = useState(true);

  const activeBook = useMemo(() => {
    return books.find(b => b.id === selectedBookId) || books[0];
  }, [books, selectedBookId]);

  // Real calculation based on inputs
  const evaluation = useMemo(() => {
    if (!activeBook) return { estimatedValue: 0, discountPercent: 0, score: 90 };

    let conditionMultiplier = 0.50; // base on original price
    if (selectedCondition === 'Brand New') conditionMultiplier = 0.85;
    else if (selectedCondition === 'Like New') conditionMultiplier = 0.70;
    else if (selectedCondition === 'Very Good') conditionMultiplier = 0.55;
    else if (selectedCondition === 'Good') conditionMultiplier = 0.40;

    let jacketAdjustment = hasDustJacket ? 1.05 : 0.95;
    let markingAdjustment = hasMarkings ? 0.85 : 1.0;
    let sellerTrustBonus = isVerifiedSeller ? 1.04 : 1.0;

    const baseVal = activeBook.originalPrice * conditionMultiplier * jacketAdjustment * markingAdjustment * sellerTrustBonus;
    const finalVal = Math.min(activeBook.originalPrice * 0.95, Math.max(activeBook.originalPrice * 0.25, baseVal));
    const discount = Math.round(((activeBook.originalPrice - finalVal) / activeBook.originalPrice) * 100);

    return {
      estimatedValue: finalVal,
      discountPercent: discount,
      qualityScore: Math.round(conditionMultiplier * 100 * (hasMarkings ? 0.85 : 1.0)),
      carbonSavedKg: ((activeBook.pages || 300) * 0.0075).toFixed(1)
    };
  }, [activeBook, selectedCondition, hasDustJacket, hasMarkings, isVerifiedSeller]);

  if (!activeBook) return null;

  return (
    <section className="py-12 border-t border-[#ded7c8] dark:border-[#2c333d] bg-[#f5f2eb] dark:bg-[#15181d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 mb-2.5 bg-[#ede8dd] dark:bg-[#1f242c] border border-[#ded7c8] dark:border-[#2c333d] rounded text-xs font-semibold text-[#b45309]">
            <ShieldCheckIcon size={14} />
            <span>INTERACTIVE TOOL</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1c1917] dark:text-[#f4f2ed]">
            Live Condition Grader and Value Estimator
          </h2>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
            Test our condition valuation algorithm directly with real catalog inventory. Adjust grading parameters to observe fair market valuations and verified seller trust metrics.
          </p>
        </div>

        {/* Interactive Grid: 2 columns (avoid 3 in a row) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Interactive Controls */}
          <div className="lg:col-span-7 bg-[#faf8f5] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d] rounded-lg p-6 space-y-6">

            {/* 1. Book Selector */}
            <div>
              <label htmlFor="book-select" className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2">
                Select Catalog Book
              </label>
              <select
                id="book-select"
                value={selectedBookId}
                onChange={(e) => setSelectedBookId(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#f5f2eb] dark:bg-[#1f242c] border border-[#ded7c8] dark:border-[#2c333d] rounded text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]"
              >
                {books.map(b => (
                  <option key={b.id} value={b.id}>
                    {b.title} by {b.author} ({b.format})
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Condition Grading Buttons */}
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2">
                Condition Standard
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {['Brand New', 'Like New', 'Very Good', 'Good'].map((cond) => (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => setSelectedCondition(cond)}
                    className={`py-2 px-3 text-xs font-medium rounded border text-center ${selectedCondition === cond
                        ? 'bg-[#b45309] text-[#faf8f5] border-[#b45309]'
                        : 'bg-[#f5f2eb] dark:bg-[#1f242c] text-stone-700 dark:text-stone-300 border-[#ded7c8] dark:border-[#2c333d] hover:border-stone-400'
                      }`}
                  >
                    {cond}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Condition Details Checkbox Toggles */}
            <div className="space-y-3 pt-2 border-t border-[#ded7c8] dark:border-[#2c333d]">
              <span className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                Physical Attributes
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <label className="flex items-center gap-2 p-2.5 bg-[#f5f2eb] dark:bg-[#1f242c] border border-[#ded7c8] dark:border-[#2c333d] rounded cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasDustJacket}
                    onChange={(e) => setHasDustJacket(e.target.checked)}
                    className="accent-[#b45309]"
                  />
                  <span>Original Dust Jacket</span>
                </label>

                <label className="flex items-center gap-2 p-2.5 bg-[#f5f2eb] dark:bg-[#1f242c] border border-[#ded7c8] dark:border-[#2c333d] rounded cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasMarkings}
                    onChange={(e) => setHasMarkings(e.target.checked)}
                    className="accent-[#b45309]"
                  />
                  <span>Marginalia or Notes</span>
                </label>

                <label className="flex items-center gap-2 p-2.5 bg-[#f5f2eb] dark:bg-[#1f242c] border border-[#ded7c8] dark:border-[#2c333d] rounded cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isVerifiedSeller}
                    onChange={(e) => setIsVerifiedSeller(e.target.checked)}
                    className="accent-[#b45309]"
                  />
                  <span>Verified Seller Badge</span>
                </label>
              </div>
            </div>

            {/* Live Parameter Summary */}
            <div className="p-3.5 bg-[#ede8dd] dark:bg-[#1f242c] border border-[#ded7c8] dark:border-[#2c333d] rounded text-xs text-stone-600 dark:text-stone-400 flex flex-wrap items-center justify-between gap-2">
              <span>Standard: {selectedCondition}</span>
              <span>Jacket: {hasDustJacket ? 'Present' : 'Missing'}</span>
              <span>Notes: {hasMarkings ? 'Detected' : 'Clean Pages'}</span>
              <span>Trust: {isVerifiedSeller ? 'Verified' : 'Standard'}</span>
            </div>

          </div>

          {/* Right Column: Live Output & Action Preview */}
          <div className="lg:col-span-5 bg-[#faf8f5] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d] rounded-lg p-6 space-y-6">

            <div className="border-b border-[#ded7c8] dark:border-[#2c333d] pb-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#b45309]">
                Estimated Fair Market Resale
              </span>
              <div className="mt-2 flex items-baseline justify-between">
                <div>
                  <span className="font-display text-3xl font-extrabold text-[#1c1917] dark:text-[#f4f2ed]">
                    {formatPrice(evaluation.estimatedValue)}
                  </span>
                  <span className="ml-2 text-xs text-stone-500 line-through">
                    {formatPrice(activeBook.originalPrice)}
                  </span>
                </div>
                <span className="px-2 py-0.5 text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-800 rounded">
                  {evaluation.discountPercent}% Savings
                </span>
              </div>
            </div>

            {/* Metrics Breakdown (Authentic collector/seller criteria) */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-[#ede8dd] dark:border-[#20252c]">
                <span className="text-stone-500">Physical Grade:</span>
                <span className="font-semibold text-[#1c1917] dark:text-[#f4f2ed]">{selectedCondition} ({hasMarkings ? 'Noted' : 'Clean Text Block'})</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#ede8dd] dark:border-[#20252c]">
                <span className="text-stone-500">Environmental Savings:</span>
                <span className="font-semibold text-[#1c1917] dark:text-[#f4f2ed]">{evaluation.carbonSavedKg} kg CO2 offset</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#ede8dd] dark:border-[#20252c]">
                <span className="text-stone-500">Buyer Protection:</span>
                <span className="font-semibold text-[#1c1917] dark:text-[#f4f2ed]">48-Hour Escrow Inspection</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-stone-500">Courier Transit:</span>
                <span className="font-semibold text-[#1c1917] dark:text-[#f4f2ed]">Tracked nationwide delivery</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => onAddToCart && onAddToCart(activeBook)}
                className="flex-1 py-2.5 px-4 bg-[#b45309] hover:bg-[#92400e] text-[#faf8f5] text-xs font-semibold rounded flex items-center justify-center gap-2"
              >
                <ShoppingBagIcon size={14} />
                <span>Add Verified Copy</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenBook && onOpenBook(activeBook)}
                className="py-2.5 px-4 bg-[#f5f2eb] dark:bg-[#1f242c] hover:bg-[#ede8dd] dark:hover:bg-[#2c333d] border border-[#ded7c8] dark:border-[#2c333d] text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] rounded flex items-center justify-center gap-1.5"
              >
                <span>Full Book Specs</span>
                <ArrowRightIcon size={13} />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

