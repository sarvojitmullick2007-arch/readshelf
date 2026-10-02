import React from 'react';
import { PlusCircle, ArrowRight, Sparkles, BookOpen, Coins } from 'lucide-react';

export default function SellBannerCTA({ onSellClick, onBrowseClick }) {
  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-3xl bg-gradient-to-r from-amber-600 via-amber-700 to-stone-900 text-white p-8 sm:p-14 overflow-hidden shadow-2xl">
          
          {/* Ambient Glows & Accents */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute left-1/3 top-0 w-60 h-60 bg-white/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl space-y-5">
            
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-amber-100 text-xs font-bold tracking-wide">
              <Coins className="w-3.5 h-3.5" />
              <span>EARN FROM YOUR PRE-LOVED BOOKS</span>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
              Have books gathering dust on your shelf?
            </h2>

            <p className="text-sm sm:text-base text-amber-100/90 leading-relaxed font-normal">
              Clear your space and pass on your favorite stories. Our average reader earns <strong>$85</strong> selling 6 pre-read books. Zero listing fees, protected payouts, and instant buyer connections.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onSellClick}
                className="px-6 py-3.5 rounded-2xl bg-white text-stone-950 hover:bg-amber-50 font-bold text-sm shadow-lg shadow-black/20 flex items-center gap-2 active:scale-95 transition-all"
              >
                <PlusCircle className="w-4 h-4 text-amber-600" />
                <span>List a Book in 60 Seconds</span>
              </button>

              <button
                onClick={onBrowseClick}
                className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm transition-all"
              >
                <span>Browse What Others Are Selling</span>
              </button>
            </div>

          </div>

          {/* Decorative Book Illustration icon */}
          <div className="hidden lg:flex absolute right-12 top-1/2 -translate-y-1/2 items-center justify-center">
            <div className="w-48 h-48 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center animate-float-slow">
              <BookOpen className="w-24 h-24 text-amber-200/80" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
