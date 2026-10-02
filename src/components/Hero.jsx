import React from 'react';
import { Search, PlusCircle, ArrowRight, ShieldCheck, Sparkles, BookCheck, TrendingUp } from 'lucide-react';

export default function Hero({ 
  searchQuery, 
  setSearchQuery, 
  onSearchSubmit, 
  onExploreClick, 
  onSellClick,
  onBookClick,
  featuredBooks 
}) {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24 border-b border-stone-200/60 dark:border-slate-800/80">
      
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-400/10 dark:bg-amber-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100/80 dark:bg-amber-950/60 border border-amber-300/60 dark:border-amber-700/50 text-amber-900 dark:text-amber-300 text-xs sm:text-sm font-semibold tracking-wide">
              <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400 animate-pulse" />
              <span>Sustainable Community Book Marketplace</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Give books a second chapter.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-500 to-amber-700 dark:from-amber-400 dark:via-orange-300 dark:to-yellow-400">
                Buy, sell & read.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Explore thousands of pre-loved and brand-new books from verified readers. 
              Save up to <strong>70% off retail</strong>, or turn your shelf clutter into instant cash with zero listing fees.
            </p>

            {/* Quick Hero Search Input */}
            <form 
              onSubmit={(e) => { e.preventDefault(); onSearchSubmit(); }}
              className="max-w-xl mx-auto lg:mx-0"
            >
              <div className="relative flex items-center shadow-lg shadow-stone-200/50 dark:shadow-none rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 p-1.5 focus-within:ring-2 focus-within:ring-amber-500/40 focus-within:border-amber-500 transition-all">
                <Search className="w-5 h-5 ml-3 text-stone-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, author, or genre (e.g. Atomic Habits, Fiction)..."
                  className="w-full bg-transparent px-3 py-2 text-sm sm:text-base text-slate-800 dark:text-white placeholder-stone-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-medium text-sm flex items-center gap-1.5 transition-all active:scale-95 shrink-0"
                >
                  <span>Search</span>
                </button>
              </div>
            </form>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-stone-100 font-semibold text-sm shadow-md transition-all active:scale-95"
              >
                <span>Browse Marketplace</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onSellClick}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-700/60 font-semibold text-sm transition-all active:scale-95"
              >
                <PlusCircle className="w-4 h-4" />
                <span>List a Book for Sale</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-4 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 border-t border-stone-200/80 dark:border-slate-800/80">
              <div>
                <p className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white">12,500+</p>
                <p className="text-xs text-stone-500 dark:text-slate-400">Books Circulated</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white">Up to 70%</p>
                <p className="text-xs text-stone-500 dark:text-slate-400">Reader Savings</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white">4.9 / 5.0</p>
                <p className="text-xs text-stone-500 dark:text-slate-400">Seller Trust Rating</p>
              </div>
            </div>

          </div>

          {/* Right Column: Floating 3D Book Shelf Visual */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full max-w-md h-[400px] flex items-center justify-center">
              
              {/* Backing book aura */}
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 via-orange-500/10 to-indigo-500/20 rounded-3xl filter blur-2xl -z-10" />

              {/* 3 Interactive Book Cards Layered */}
              {featuredBooks && featuredBooks.slice(0, 3).map((book, idx) => {
                const zIndex = idx === 1 ? 'z-30 scale-105 shadow-2xl' : idx === 0 ? 'z-20 -translate-x-14 rotate-[-6deg]' : 'z-10 translate-x-14 rotate-[6deg]';
                
                return (
                  <div
                    key={book.id}
                    onClick={() => onBookClick(book)}
                    className={`absolute cursor-pointer transition-all duration-300 hover:scale-110 hover:z-40 hover:rotate-0 select-none ${zIndex}`}
                    style={{
                      transformOrigin: 'bottom center',
                      bottom: idx === 1 ? '40px' : '50px'
                    }}
                    title={`Click to preview ${book.title}`}
                  >
                    {/* Book spine simulation container */}
                    <div className="w-48 sm:w-52 h-72 sm:h-76 rounded-r-xl rounded-l-sm bg-gradient-to-br from-stone-900 to-slate-950 p-4 text-white flex flex-col justify-between shadow-2xl border-r-2 border-t border-b border-stone-800 relative overflow-hidden group">
                      
                      {/* Left spine binding shadow */}
                      <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/60 to-transparent pointer-events-none" />
                      
                      {/* Top ribbon badge */}
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] tracking-wider font-bold uppercase bg-amber-500/90 text-stone-950 px-2 py-0.5 rounded-full shadow-sm">
                          {book.condition}
                        </span>
                        <span className="text-xs font-bold text-amber-300 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-md">
                          ${book.price.toFixed(2)}
                        </span>
                      </div>

                      {/* Book Cover Typography */}
                      <div className="my-auto text-center px-1">
                        <p className="text-[10px] uppercase tracking-widest text-stone-300 font-semibold mb-1">
                          {book.genre}
                        </p>
                        <h3 className="font-display font-bold text-lg sm:text-xl text-white leading-tight drop-shadow-md">
                          {book.title}
                        </h3>
                        <p className="text-xs text-amber-200/90 font-medium mt-1">
                          by {book.author}
                        </p>
                      </div>

                      {/* Seller Tag */}
                      <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-stone-300">
                        <span className="truncate">{book.seller.avatar} {book.seller.name}</span>
                        <span className="text-amber-400 font-bold">★ {book.rating}</span>
                      </div>

                    </div>
                  </div>
                );
              })}

              <div className="absolute -bottom-4 text-xs font-medium text-stone-400 dark:text-slate-500 bg-white/70 dark:bg-slate-900/80 px-3 py-1 rounded-full border border-stone-200 dark:border-slate-800">
                ✨ Click any book for instant preview
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
