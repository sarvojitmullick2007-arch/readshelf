import React, { useState } from 'react';
import { 
  BookOpen, 
  ShoppingBag, 
  Heart, 
  Sun, 
  Moon, 
  PlusCircle, 
  User, 
  Menu, 
  X,
  Search,
  Sparkles
} from 'lucide-react';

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
  onNavigateSection 
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-stone-50/90 dark:bg-slate-950/90 border-b border-stone-200/80 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo */}
          <div 
            onClick={() => onNavigateSection('home')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-400 flex items-center justify-center text-white shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform duration-300">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-1 font-display">
                Read<span className="text-amber-600 dark:text-amber-400 font-extrabold">Shelf</span>
              </span>
              <span className="text-[10px] tracking-wider uppercase text-stone-500 dark:text-slate-400 font-medium hidden sm:block">
                Buy & Sell Community
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => onNavigateSection('home')}
              className="text-sm font-medium text-slate-600 hover:text-amber-600 dark:text-slate-300 dark:hover:text-amber-400 transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => onNavigateSection('books')}
              className="text-sm font-medium text-slate-600 hover:text-amber-600 dark:text-slate-300 dark:hover:text-amber-400 transition-colors"
            >
              Browse Books
            </button>
            <button 
              onClick={() => onNavigateSection('categories')}
              className="text-sm font-medium text-slate-600 hover:text-amber-600 dark:text-slate-300 dark:hover:text-amber-400 transition-colors"
            >
              Categories
            </button>
            <button 
              onClick={() => onNavigateSection('how-it-works')}
              className="text-sm font-medium text-slate-600 hover:text-amber-600 dark:text-slate-300 dark:hover:text-amber-400 transition-colors flex items-center gap-1"
            >
              <span>How It Works</span>
              <span className="text-[10px] bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 px-1.5 py-0.5 rounded-full font-semibold">
                Safe
              </span>
            </button>
          </nav>

          {/* Right Action Icons & Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Theme Toggle Button */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 sm:p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-stone-200/70 dark:hover:bg-slate-800 transition-all active:scale-95"
              aria-label="Toggle theme"
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-amber-400 hover:rotate-90 transition-transform duration-300" />
              ) : (
                <Moon className="w-5 h-5 text-slate-700 hover:-rotate-12 transition-transform duration-300" />
              )}
            </button>

            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2 sm:p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-stone-200/70 dark:hover:bg-slate-800 transition-all active:scale-95"
              aria-label="View Saved Books"
              title="Saved Books"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow-sm animate-scale-in">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 sm:p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-stone-200/70 dark:hover:bg-slate-800 transition-all active:scale-95"
              aria-label="Shopping Cart"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-600 text-[10px] font-bold text-white shadow-sm animate-scale-in">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Sell a Book Button (Primary Highlight) */}
            <button
              onClick={onOpenSellModal}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-sm shadow-amber-500/25 active:scale-95 transition-all duration-200"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Sell a Book</span>
            </button>

            {/* User Login/Profile */}
            {currentUser ? (
              <div className="relative group">
                <button
                  onClick={onLogout}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border border-stone-200 dark:border-slate-800 hover:bg-stone-100 dark:hover:bg-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 transition-all"
                  title="Click to log out"
                >
                  <span className="w-7 h-7 rounded-full bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 flex items-center justify-center font-bold text-xs">
                    {currentUser.name.charAt(0)}
                  </span>
                  <span className="hidden lg:inline text-xs font-semibold">{currentUser.name.split(' ')[0]}</span>
                  <span className="text-[10px] text-stone-400">Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => onOpenAuthModal('login')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-medium border border-stone-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-amber-500 hover:text-amber-600 dark:hover:border-amber-400 dark:hover:text-amber-400 transition-all"
              >
                <User className="w-4 h-4" />
                <span>Log In</span>
              </button>
            )}

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-stone-200 dark:hover:bg-slate-800"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-stone-200 dark:border-slate-800 space-y-3 animate-fade-in">
            <button 
              onClick={() => { onNavigateSection('home'); setMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800"
            >
              Home
            </button>
            <button 
              onClick={() => { onNavigateSection('books'); setMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800"
            >
              Browse Books
            </button>
            <button 
              onClick={() => { onNavigateSection('categories'); setMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800"
            >
              Categories
            </button>
            <button 
              onClick={() => { onNavigateSection('how-it-works'); setMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800"
            >
              How Buying & Selling Works
            </button>
            
            <div className="pt-2">
              <button
                onClick={() => { onOpenSellModal(); setMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold bg-amber-600 text-white shadow-sm"
              >
                <PlusCircle className="w-5 h-5" />
                <span>Sell a Book</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </header>
  );
}
