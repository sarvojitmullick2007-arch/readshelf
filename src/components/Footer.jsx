import React, { useState } from 'react';
import { BookOpen, Heart, Mail, CheckCircle, ArrowRight } from 'lucide-react';

export default function Footer({ onNavigateSection, onOpenSellModal }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="bg-stone-900 text-stone-300 dark:bg-slate-950 dark:text-slate-400 border-t border-stone-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-400 flex items-center justify-center text-white shadow-md">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-display text-white tracking-tight">
                Read<span className="text-amber-500">Shelf</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-stone-400 max-w-sm leading-relaxed">
              ReadShelf is a peer-to-peer sustainable book marketplace. We empower readers to give pre-loved books a continuous journey while saving up to 70% off retail prices.
            </p>

            <div className="flex items-center gap-2 text-xs text-stone-400">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              <span>100% Certified Eco-Friendly & Verified Community</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Marketplace
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button 
                  onClick={() => onNavigateSection('books')}
                  className="hover:text-amber-400 transition-colors"
                >
                  Browse All Books
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateSection('categories')}
                  className="hover:text-amber-400 transition-colors"
                >
                  Featured Genres
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenSellModal}
                  className="hover:text-amber-400 transition-colors text-amber-500 font-semibold"
                >
                  + Sell a Book Today
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateSection('how-it-works')}
                  className="hover:text-amber-400 transition-colors"
                >
                  How It Works
                </button>
              </li>
            </ul>
          </div>

          {/* Trust & Legal */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Safety & Support
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Buyer Protection Guarantee</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Condition Standards</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Community Guidelines</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Privacy & Terms</a></li>
            </ul>
          </div>

          {/* Newsletter Subscribe */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Rare Book Drops
            </h4>
            <p className="text-xs text-stone-400">
              Subscribe to get notified of 50%+ discounts, first editions, and weekly staff picks.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full pl-9 pr-3 py-2 text-xs bg-stone-800 dark:bg-slate-900 rounded-xl border border-stone-700 text-white placeholder-stone-500 focus:outline-none focus:border-amber-500"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            {subscribed && (
              <p className="text-xs text-emerald-400 font-medium animate-fade-in">
                ✓ You're on the list! Welcome to the book club.
              </p>
            )}
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-8 border-t border-stone-800 text-xs text-stone-500 dark:text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 ReadShelf Marketplace Inc. Built with React & Tailwind CSS.</p>
          <div className="flex items-center gap-1 text-stone-400">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-current inline" />
            <span>for book lovers everywhere.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
