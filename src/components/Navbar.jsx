import React, { useState } from 'react';
import {
  BookOpenIcon,
  ShoppingBagIcon,
  HeartIcon,
  SunIcon,
  MoonIcon,
  PlusCircleIcon,
  UserIcon,
  CloseIcon
} from './icons';

export default function Navbar({
  darkMode,
  setDarkMode,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenSellModal,
  onOpenAuthModal,
  currentUser,
  onLogout,
  onNavigateSection,
  onOpenTerms,
  onOpenPrivacy
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#faf8f5] dark:bg-[#121417] border-b border-[#ded7c8] dark:border-[#2c333d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">

          {/* Logo (Refined, architectural monogram without harsh gradients) */}
          <div
            onClick={() => onNavigateSection('home')}
            className="flex items-center gap-2.5 cursor-pointer select-none"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter') onNavigateSection('home'); }}
            aria-label="ReadShelf Home"
          >
            <div className="w-8 h-8 rounded bg-[#b45309] flex items-center justify-center text-[#faf8f5]">
              <BookOpenIcon size={17} />
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-bold tracking-tight text-[#1c1917] dark:text-[#f4f2ed] font-display leading-tight">
                Read<span className="text-[#b45309]">Shelf</span>
              </span>
              <span className="text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400 font-medium hidden sm:block">

              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300">
            <button
              onClick={() => onNavigateSection('home')}
              className="hover:text-[#b45309] dark:hover:text-amber-400 py-1"
            >
              Overview
            </button>
            <button
              onClick={() => onNavigateSection('books')}
              className="hover:text-[#b45309] dark:hover:text-amber-400 py-1"
            >
              Browse Catalog
            </button>
            <button
              onClick={() => onNavigateSection('categories')}
              className="hover:text-[#b45309] dark:hover:text-amber-400 py-1"
            >
              Genres
            </button>
            <button
              onClick={() => onNavigateSection('grader')}
              className="hover:text-[#b45309] dark:hover:text-amber-400 py-1"
            >
              Condition Grader
            </button>
            <button
              onClick={() => onNavigateSection('how-it-works')}
              className="hover:text-[#b45309] dark:hover:text-amber-400 py-1 flex items-center gap-1.5"
            >
              <span>How It Works</span>
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#ede8dd] dark:bg-[#1f242c] text-[#b45309]">
                Verified
              </span>
            </button>
          </nav>

          {/* Right Action Icons & Buttons */}
          <div className="flex items-center gap-2">

            {/* Theme Toggle Button */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded border border-transparent hover:border-[#ded7c8] dark:hover:border-[#2c333d] text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white"
              aria-label="Toggle theme"
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {darkMode ? <SunIcon size={18} /> : <MoonIcon size={18} />}
            </button>

            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2 rounded border border-transparent hover:border-[#ded7c8] dark:hover:border-[#2c333d] text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white"
              aria-label="Saved Books"
              title="Saved Books"
            >
              <HeartIcon size={18} />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 min-w-[16px] px-1 items-center justify-center rounded text-[10px] font-bold bg-[#991b1b] text-white">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 rounded border border-transparent hover:border-[#ded7c8] dark:hover:border-[#2c333d] text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white"
              aria-label="Shopping Cart"
              title="Shopping Cart"
            >
              <ShoppingBagIcon size={18} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 min-w-[16px] px-1 items-center justify-center rounded text-[10px] font-bold bg-[#b45309] text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Sell a Book Button */}
            <button
              onClick={onOpenSellModal}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold bg-[#b45309] hover:bg-[#92400e] text-[#faf8f5]"
            >
              <PlusCircleIcon size={15} />
              <span>List a Book</span>
            </button>

            {/* User Login/Profile */}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={onLogout}
                  className="flex items-center gap-2 pl-2 pr-2.5 py-1 rounded border border-[#ded7c8] dark:border-[#2c333d] text-xs font-semibold text-stone-700 dark:text-stone-300 hover:bg-[#ede8dd] dark:hover:bg-[#1f242c]"
                  title="Click to log out"
                >
                  <span className="w-5 h-5 rounded bg-[#ede8dd] dark:bg-[#1f242c] text-[#b45309] flex items-center justify-center font-bold text-[10px]">
                    {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                  </span>
                  <span className="hidden lg:inline">{currentUser.name.split(' ')[0]}</span>
                  <span className="text-[10px] text-stone-400">Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => onOpenAuthModal('login')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold border border-[#ded7c8] dark:border-[#2c333d] text-stone-700 dark:text-stone-200 hover:border-[#b45309] hover:text-[#b45309]"
              >
                <UserIcon size={14} />
                <span>Sign In</span>
              </button>
            )}

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded border border-[#ded7c8] dark:border-[#2c333d] text-stone-700 dark:text-stone-300"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <CloseIcon size={18} /> : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>

          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#ded7c8] dark:border-[#2c333d] space-y-2 bg-[#f5f2eb] dark:bg-[#15181d] px-2 rounded-b">
            <button
              onClick={() => { onNavigateSection('home'); setMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300 hover:bg-[#ede8dd] dark:hover:bg-[#1f242c] rounded"
            >
              Overview
            </button>
            <button
              onClick={() => { onNavigateSection('books'); setMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300 hover:bg-[#ede8dd] dark:hover:bg-[#1f242c] rounded"
            >
              Browse Catalog
            </button>
            <button
              onClick={() => { onNavigateSection('categories'); setMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300 hover:bg-[#ede8dd] dark:hover:bg-[#1f242c] rounded"
            >
              Genres
            </button>
            <button
              onClick={() => { onNavigateSection('grader'); setMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300 hover:bg-[#ede8dd] dark:hover:bg-[#1f242c] rounded"
            >
              Condition Grader
            </button>
            <button
              onClick={() => { onNavigateSection('how-it-works'); setMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300 hover:bg-[#ede8dd] dark:hover:bg-[#1f242c] rounded"
            >
              How It Works
            </button>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => { onOpenSellModal(); setMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center gap-2 py-2 rounded text-xs font-semibold bg-[#b45309] text-[#faf8f5]"
              >
                <PlusCircleIcon size={14} />
                <span>List a Book for Sale</span>
              </button>

              <div className="flex justify-around pt-2 text-[11px] text-stone-500 border-t border-[#ded7c8] dark:border-[#2c333d]">
                <button onClick={() => { onOpenTerms && onOpenTerms(); setMobileMenuOpen(false); }}>
                  Terms of Service
                </button>
                <span>|</span>
                <button onClick={() => { onOpenPrivacy && onOpenPrivacy(); setMobileMenuOpen(false); }}>
                  Privacy Policy
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </header>
  );
}
