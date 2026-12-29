import React from 'react';
import { 
  BookOpenIcon, 
  MapPinIcon, 
  ShieldCheckIcon, 
  HeartIcon, 
  CheckCircleIcon 
} from './icons';

export default function Footer({ onNavigateSection, onOpenTerms, onOpenPrivacy }) {
  return (
    <footer className="bg-[#0B1120] text-slate-300 border-t border-[#1E293B] text-xs">
      
      {/* Upper Feature Highlights (Bookchor trust row) */}
      <div className="border-b border-[#1E293B] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded bg-[#131E32] text-[#38BDF8] flex items-center justify-center shrink-0">
                <CheckCircleIcon size={18} />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm">Genuine & Verified</h4>
                <p className="text-slate-400 text-[11px] mt-0.5">Every volume inspected before dispatch</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded bg-[#131E32] text-[#38BDF8] flex items-center justify-center shrink-0">
                <ShieldCheckIcon size={18} />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm">Escrow Protection</h4>
                <p className="text-slate-400 text-[11px] mt-0.5">48-hour physical inspection guarantee</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded bg-[#131E32] text-[#38BDF8] flex items-center justify-center shrink-0">
                <MapPinIcon size={18} />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm">Pan-India Courier</h4>
                <p className="text-slate-400 text-[11px] mt-0.5">Tracked subsidized nationwide delivery</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded bg-[#131E32] text-[#38BDF8] flex items-center justify-center shrink-0">
                <HeartIcon size={18} />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm">Circular Reading</h4>
                <p className="text-slate-400 text-[11px] mt-0.5">Keep books circulating from reader to reader</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-[#38BDF8] text-[#0F172A] flex items-center justify-center">
                <BookOpenIcon size={18} />
              </div>
              <span className="text-lg font-bold font-display text-white">
                Read<span className="text-[#FB923C]">Shelf</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              ReadShelf is a curated online bookstore for pre-read and authentic volumes across India. Connect directly with verified readers and bookstores with safe delivery and zero listing fees.
            </p>
            <div className="text-[11px] text-slate-500 pt-2">
              Technology: React &bull; Vite &bull; Node.js Express &bull; Neon PostgreSQL
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-2.5">
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider">Bookstore</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li><button onClick={() => onNavigateSection('home')} className="hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => onNavigateSection('catalog')} className="hover:text-white transition-colors">All 100 Books</button></li>
              <li><button onClick={() => onNavigateSection('bestsellers')} className="hover:text-white transition-colors">Literary Essentials</button></li>
              <li><button onClick={() => onNavigateSection('collections')} className="hover:text-white transition-colors">Curated Collections</button></li>
            </ul>
          </div>

          {/* Sell & Support */}
          <div className="md:col-span-3 space-y-2.5">
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider">Reader Services</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li><button onClick={() => onNavigateSection('sell')} className="hover:text-white transition-colors">Sell a Book</button></li>
              <li><button onClick={() => onNavigateSection('about')} className="hover:text-white transition-colors">About ReadShelf</button></li>
              <li><button onClick={() => onNavigateSection('faq')} className="hover:text-white transition-colors">Frequently Asked Questions</button></li>
              <li><button onClick={onOpenTerms} className="hover:text-white transition-colors">Terms of Service</button></li>
              <li><button onClick={onOpenPrivacy} className="hover:text-white transition-colors">Privacy Notice</button></li>
            </ul>
          </div>

          {/* Payment & Security */}
          <div className="md:col-span-2 space-y-2.5">
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider">Security</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Escrow funds released only after package delivery and reader physical verification window.
            </p>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 pt-6 border-t border-[#1E293B] flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2">
          <span>&copy; {new Date().getFullYear()} ReadShelf Books. All rights reserved.</span>
          <span>Curated Indian Online Bookstore Platform</span>
        </div>
      </div>

    </footer>
  );
}
