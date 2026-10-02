import React, { useState } from 'react';
import { ShoppingBag, PlusCircle, ShieldCheck, Truck, RefreshCw, Sparkles, HeartHandshake, Check } from 'lucide-react';

export default function HowItWorks({ onSellClick, onBrowseClick }) {
  const [activeTab, setActiveTab] = useState('buy'); // 'buy' | 'sell'

  return (
    <section id="how-it-works" className="py-16 sm:py-24 border-b border-stone-200/60 dark:border-slate-800/80 bg-stone-50/50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            <span>HOW READSHELF WORKS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white">
            Designed for readers, by readers
          </h2>

          <p className="text-sm sm:text-base text-stone-600 dark:text-slate-300">
            A sustainable, peer-to-peer ecosystem where books find second lives and shelves stay uncluttered.
          </p>

          {/* Buy vs Sell Tab Toggle */}
          <div className="inline-flex p-1 rounded-2xl bg-stone-200/80 dark:bg-slate-800 mt-4">
            <button
              onClick={() => setActiveTab('buy')}
              className={`px-6 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'buy'
                  ? 'bg-white dark:bg-slate-700 text-amber-600 dark:text-amber-400 shadow-sm'
                  : 'text-stone-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              📖 How to Buy Books
            </button>
            <button
              onClick={() => setActiveTab('sell')}
              className={`px-6 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'sell'
                  ? 'bg-white dark:bg-slate-700 text-amber-600 dark:text-amber-400 shadow-sm'
                  : 'text-stone-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              💰 How to Sell Books
            </button>
          </div>
        </div>

        {/* Tab Content: Buying */}
        {activeTab === 'buy' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-stone-200 dark:border-slate-800 p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
              <span className="text-5xl font-black text-amber-500/15 dark:text-amber-400/10 absolute top-4 right-4 select-none font-display">01</span>
              <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-6">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">
                1. Browse & Filter
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-400 leading-relaxed mb-4">
                Explore thousands of pre-loved and collector books with condition tags, live photos, and transparent seller notes.
              </p>
              <ul className="text-xs text-stone-500 dark:text-slate-400 space-y-1.5">
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> Save up to 70% vs retail</li>
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> Filter by condition & distance</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-stone-200 dark:border-slate-800 p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
              <span className="text-5xl font-black text-amber-500/15 dark:text-amber-400/10 absolute top-4 right-4 select-none font-display">02</span>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">
                2. Protected Checkout
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-400 leading-relaxed mb-4">
                Pay securely with encrypted checkout. ReadShelf holds funds until you receive and verify the book is as described.
              </p>
              <ul className="text-xs text-stone-500 dark:text-slate-400 space-y-1.5">
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> 100% Buyer Guarantee</li>
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> Verified Seller IDs</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-stone-200 dark:border-slate-800 p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
              <span className="text-5xl font-black text-amber-500/15 dark:text-amber-400/10 absolute top-4 right-4 select-none font-display">03</span>
              <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-6">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">
                3. Fast Delivery / Pickup
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-400 leading-relaxed mb-4">
                Receive tracked doorstep delivery in eco-friendly packaging, or meet neighbors for instantaneous free local pickup.
              </p>
              <ul className="text-xs text-stone-500 dark:text-slate-400 space-y-1.5">
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> Free shipping on orders $25+</li>
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> Real-time tracking numbers</li>
              </ul>
            </div>

          </div>
        ) : (
          /* Tab Content: Selling */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-stone-200 dark:border-slate-800 p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
              <span className="text-5xl font-black text-amber-500/15 dark:text-amber-400/10 absolute top-4 right-4 select-none font-display">01</span>
              <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-6">
                <PlusCircle className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">
                1. List in Under 2 Mins
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-400 leading-relaxed mb-4">
                Fill in the book title, pick condition, and set your price. See a live mockup of how buyers will see your listing.
              </p>
              <ul className="text-xs text-stone-500 dark:text-slate-400 space-y-1.5">
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> $0 listing fees</li>
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> Automatic ISBN data fill</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-stone-200 dark:border-slate-800 p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
              <span className="text-5xl font-black text-amber-500/15 dark:text-amber-400/10 absolute top-4 right-4 select-none font-display">02</span>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">
                2. Connect with Buyers
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-400 leading-relaxed mb-4">
                Get notified when an avid reader buys your copy. Print prepaid shipping labels or agree on a safe neighborhood handoff.
              </p>
              <ul className="text-xs text-stone-500 dark:text-slate-400 space-y-1.5">
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> Automated shipping labels</li>
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> Built-in messaging</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-stone-200 dark:border-slate-800 p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
              <span className="text-5xl font-black text-amber-500/15 dark:text-amber-400/10 absolute top-4 right-4 select-none font-display">03</span>
              <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-6">
                <RefreshCw className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">
                3. Instant Payouts
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-400 leading-relaxed mb-4">
                Funds deposit straight to your bank account or store credit to buy your next stack of books for zero net cost.
              </p>
              <ul className="text-xs text-stone-500 dark:text-slate-400 space-y-1.5">
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> Fast direct deposits</li>
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> Bonus 5% if converted to ReadShelf credit</li>
              </ul>
            </div>

          </div>
        )}

        {/* Action bar below */}
        <div className="mt-12 text-center flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onSellClick}
            className="px-6 py-3 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-md transition-all active:scale-95"
          >
            Start Selling Your Books
          </button>
          <button
            onClick={onBrowseClick}
            className="px-6 py-3 rounded-2xl bg-stone-200 dark:bg-slate-800 hover:bg-stone-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm transition-all"
          >
            Browse Today's Featured Titles
          </button>
        </div>

      </div>
    </section>
  );
}
