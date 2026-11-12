import React, { useState } from 'react';
import { BookOpenIcon, MailIcon, CheckCircleIcon, ArrowRightIcon } from './icons';

export default function Footer({ onNavigateSection, onOpenSellModal, onOpenTerms, onOpenPrivacy }) {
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
    <footer className="bg-[#121417] text-stone-300 border-t border-[#2c333d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded bg-[#b45309] flex items-center justify-center text-[#faf8f5]">
                <BookOpenIcon size={17} />
              </div>
              <span className="text-lg font-bold font-display text-white tracking-tight">
                Read<span className="text-[#b45309]">Shelf</span>
              </span>
            </div>

            <p className="text-xs text-stone-400 max-w-sm leading-relaxed">
              ReadShelf is a peer-to-peer sustainable book exchange network. We empower readers to circulate pre-loved volumes, minimize paper pulp production, and discover verified editions at honest market rates.
            </p>

            <div className="flex items-center gap-2 text-xs text-stone-400 pt-1">
              <CheckCircleIcon size={14} className="text-emerald-400" />
              <span>Certified Sustainable Community Exchange</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Marketplace
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button 
                  onClick={() => onNavigateSection('books')}
                  className="hover:text-amber-400"
                >
                  Browse Catalog
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateSection('categories')}
                  className="hover:text-amber-400"
                >
                  Genre Index
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateSection('grader')}
                  className="hover:text-amber-400"
                >
                  Condition Grader
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenSellModal}
                  className="hover:text-amber-400 text-amber-500 font-semibold"
                >
                  List a Book
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateSection('how-it-works')}
                  className="hover:text-amber-400"
                >
                  How It Works
                </button>
              </li>
            </ul>
          </div>

          {/* Trust & Legal */}
          <div className="md:col-span-2 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Trust & Legal
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button onClick={onOpenTerms} className="hover:text-amber-400 text-left">
                  Terms of Service
                </button>
              </li>
              <li>
                <button onClick={onOpenPrivacy} className="hover:text-amber-400 text-left">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('how-it-works')} className="hover:text-amber-400 text-left">
                  Buyer Protection Guarantee
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('grader')} className="hover:text-amber-400 text-left">
                  Grading Guidelines
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscribe */}
          <div className="md:col-span-3 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Catalog Digest
            </h4>
            <p className="text-xs text-stone-400">
              Receive updates on verified first editions, condition grading tools, and curated community book drops.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <MailIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="reader@domain.org"
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#181b20] rounded border border-[#2c333d] text-white placeholder-stone-500 focus:outline-none focus:border-[#b45309]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 px-3 rounded bg-[#b45309] hover:bg-[#92400e] text-[#faf8f5] font-semibold text-xs flex items-center justify-center gap-1.5"
              >
                <span>Subscribe to Digest</span>
                <ArrowRightIcon size={13} />
              </button>
            </form>

            {subscribed && (
              <p className="text-xs text-emerald-400 font-medium">
                Subscription confirmed. Welcome to the ReadShelf community.
              </p>
            )}
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="mt-10 pt-6 border-t border-[#2c333d] text-xs text-stone-500 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>&copy; 2026 ReadShelf Marketplace. All rights reserved.</p>
          <div className="flex items-center gap-1.5 text-stone-400">
            <span>Built for sustainable reading and transparent exchange.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
