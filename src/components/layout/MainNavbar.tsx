"use client";

import React, { useState, useEffect } from "react";
import Link from "@/components/CustomLink";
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
  ShieldCheck, 
  HelpCircle,
  LogOut
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { useCart } from "@/context/CartContext";

export default function MainNavbar() {
  const { cart, setIsCartOpen, itemCount } = useCart();
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [wishlistCount, setWishlistCount] = useState(0);

  // Sync theme safely without throws in private mode (Phase 0 Bug #9)
  useEffect(() => {
    setMounted(true);
    try {
      const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
      setIsDark(currentTheme === "dark");

      // Read initial wishlist count from localStorage safely
      const wishlist = localStorage.getItem("readshelf-wishlist-items");
      if (wishlist) {
        const parsedW = JSON.parse(wishlist);
        setWishlistCount(Array.isArray(parsedW) ? parsedW.length : 0);
      }
    } catch {
      // Ignored in restricted environments
    }

    // Listen for custom wishlist update events
    const handleWishlistUpdate = () => {
      try {
        const wishlist = localStorage.getItem("readshelf-wishlist-items");
        if (wishlist) {
          const parsedW = JSON.parse(wishlist);
          setWishlistCount(Array.isArray(parsedW) ? parsedW.length : 0);
        } else {
          setWishlistCount(0);
        }
      } catch {
        // Ignored
      }
    };

    window.addEventListener("readshelf-wishlist-updated", handleWishlistUpdate);

    return () => {
      window.removeEventListener("readshelf-wishlist-updated", handleWishlistUpdate);
    };
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    const themeName = next ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", themeName);
    document.documentElement.classList.toggle("dark", next);

    try {
      localStorage.setItem("readshelf-theme", themeName);
    } catch {
      // Ignored
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[var(--surface)]/90 border-b border-[var(--border)] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo */}
          <Link 
            href="/"
            className="flex items-center gap-3 group select-none focus:outline-none"
            aria-label={`${siteConfig.name} Home`}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-400 flex items-center justify-center text-white shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform duration-200">
              <BookOpen className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-dark)] font-display flex items-center">
                Read<span className="text-amber-600 dark:text-amber-400 font-extrabold">Shelf</span>
              </span>
              <span className="text-[10px] tracking-wider uppercase text-[var(--text-muted)] font-semibold hidden sm:block">
                India's Book Marketplace
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-7">
            <Link 
              href="/books" 
              className="text-sm font-medium text-[var(--text-secondary)] hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
            >
              Browse Books
            </Link>
            <Link 
              href="/how-selling-works" 
              className="text-sm font-medium text-[var(--text-secondary)] hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
            >
              How Selling Works
            </Link>
            <Link 
              href="/buyer-protection" 
              className="text-sm font-medium text-[var(--text-secondary)] hover:text-amber-600 dark:hover:text-amber-400 transition-colors flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>Buyer Protection</span>
            </Link>
            <Link 
              href="/faq" 
              className="text-sm font-medium text-[var(--text-secondary)] hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
            >
              FAQ
            </Link>
          </nav>

          {/* Right Action Icons & Primary Sell CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Theme Toggle (Phase 0 Bug #9 Fix) */}
            <button
              onClick={toggleTheme}
              type="button"
              aria-pressed={isDark}
              aria-label={mounted ? (isDark ? "Switch to light theme" : "Switch to dark theme") : "Toggle theme"}
              title={isDark ? "Switch to light theme" : "Switch to dark theme"}
              className="p-2 sm:p-2.5 rounded-full text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] transition-colors active:scale-95"
            >
              {mounted && isDark ? (
                <Sun className="w-5 h-5 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="w-5 h-5 text-slate-700" aria-hidden="true" />
              )}
            </button>

            {/* Wishlist Button */}
            <Link
              href="/account/wishlist"
              className="relative p-2 sm:p-2.5 rounded-full text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] transition-colors active:scale-95"
              aria-label={`Wishlist: ${wishlistCount} saved books`}
            >
              <Heart className="w-5 h-5" aria-hidden="true" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow-xs">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Button */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 sm:p-2.5 rounded-full text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] transition-colors active:scale-95"
              aria-label={`Shopping Cart: ${itemCount} items`}
            >
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              {itemCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-600 text-[10px] font-bold text-white shadow-xs">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Sell a Book CTA (Phase 0 Bug #19 Fix) */}
            <Link
              href="/sell"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-xs shadow-amber-500/25 active:scale-95 transition-all"
            >
              <PlusCircle className="w-4 h-4" aria-hidden="true" />
              <span>Sell a Book</span>
            </Link>

            {/* Account / Login Link */}
            <Link
              href="/account"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs sm:text-sm font-medium border border-[var(--border)] text-[var(--text-dark)] hover:border-amber-500 transition-colors"
            >
              <User className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Account</span>
            </Link>

            {/* Mobile Hamburger Trigger (Phase 0 Bug #7 Fix) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="lg:hidden p-2 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>

          </div>
        </div>

        {/* Mobile Navigation Drawer (Phase 0 Bug #7 Fix) */}
        {mobileMenuOpen && (
          <div 
            id="mobile-navigation-drawer"
            className="lg:hidden py-4 border-t border-[var(--border)] space-y-3 animate-fade-in"
          >
            <nav aria-label="Mobile Navigation" className="space-y-1">
              <Link 
                href="/books" 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-xl text-base font-medium text-[var(--text-dark)] hover:bg-[var(--surface-muted)]"
              >
                Browse All Books
              </Link>
              <Link 
                href="/how-selling-works" 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-xl text-base font-medium text-[var(--text-dark)] hover:bg-[var(--surface-muted)]"
              >
                How Selling Works
              </Link>
              <Link 
                href="/buyer-protection" 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-xl text-base font-medium text-[var(--text-dark)] hover:bg-[var(--surface-muted)]"
              >
                Buyer Protection & Escrow
              </Link>
              <Link 
                href="/faq" 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-xl text-base font-medium text-[var(--text-dark)] hover:bg-[var(--surface-muted)]"
              >
                Help & FAQ
              </Link>
              <Link 
                href="/account" 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-xl text-base font-medium text-[var(--text-dark)] hover:bg-[var(--surface-muted)]"
              >
                My Account & Orders
              </Link>
            </nav>

            <div className="pt-2">
              <Link
                href="/sell"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold bg-amber-600 hover:bg-amber-700 text-white shadow-xs"
              >
                <PlusCircle className="w-5 h-5" aria-hidden="true" />
                <span>Sell a Book on ReadShelf</span>
              </Link>
            </div>
          </div>
        )}

      </div>
    </header>
  );
}
