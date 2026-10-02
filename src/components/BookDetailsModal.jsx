import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ShoppingBag, 
  Heart, 
  CheckCircle, 
  ShieldCheck, 
  Truck, 
  MapPin, 
  BookOpen, 
  Calendar, 
  FileText, 
  MessageSquare,
  Sparkles
} from 'lucide-react';

export default function BookDetailsModal({
  book,
  onClose,
  onAddToCart,
  isInCart,
  onToggleWishlist,
  isWishlisted,
  onBuyNow
}) {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'condition' | 'reviews'
  const [sellerQuestion, setSellerQuestion] = useState('');
  const [questionSent, setQuestionSent] = useState(false);

  if (!book) return null;

  const discountPercent = Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100);

  const handleSendQuestion = (e) => {
    e.preventDefault();
    if (!sellerQuestion.trim()) return;
    setQuestionSent(true);
    setTimeout(() => {
      setQuestionSent(false);
      setSellerQuestion('');
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div 
        className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl border border-stone-200 dark:border-slate-800 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Header / Close bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-1 rounded-full border border-amber-200 dark:border-amber-900/60">
              {book.genre}
            </span>
            <span className="text-xs text-stone-400">
              Listing ID: #{book.id}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-stone-400 hover:text-stone-700 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8 flex-1">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Book Cover Presentation */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className={`w-full max-w-[280px] h-[380px] rounded-2xl bg-gradient-to-br ${book.cover.bgGradient || 'from-amber-600 to-stone-900'} p-6 text-white shadow-2xl relative flex flex-col justify-between overflow-hidden border-t border-r border-white/20 select-none`}>
                
                {/* Book Spine shadow */}
                <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-black/60 via-black/20 to-transparent pointer-events-none" />

                <div className="flex items-center justify-between z-10">
                  <span className="text-[10px] tracking-wider font-extrabold uppercase bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full text-stone-200">
                    {book.condition}
                  </span>
                  {discountPercent > 0 && (
                    <span className="text-xs font-black bg-amber-500 text-stone-950 px-2.5 py-0.5 rounded-full shadow-sm">
                      {discountPercent}% OFF
                    </span>
                  )}
                </div>

                <div className="my-auto text-center px-2 z-10">
                  <p className="text-[10px] tracking-widest uppercase text-amber-200/90 font-semibold mb-2">
                    {book.cover.tagline || 'BESTSELLER'}
                  </p>
                  <h2 className="font-display font-black text-2xl sm:text-3xl text-white leading-tight drop-shadow-md">
                    {book.title}
                  </h2>
                  <p className="text-sm text-stone-200 mt-2 font-medium">
                    {book.author}
                  </p>
                </div>

                <div className="flex items-center justify-between z-10 text-xs text-stone-300 border-t border-white/10 pt-2">
                  <span>{book.format}</span>
                  <span>{book.pages} pages</span>
                </div>
              </div>

              {/* Verified Book Protection Guarantee */}
              <div className="w-full max-w-[280px] mt-4 p-3 rounded-2xl bg-stone-50 dark:bg-slate-800/80 border border-stone-200 dark:border-slate-700 text-xs space-y-1.5">
                <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>ReadShelf Buyer Protection</span>
                </div>
                <p className="text-stone-500 dark:text-slate-400 text-[11px] leading-relaxed">
                  Money-back guarantee if the book doesn't match the condition described by the seller.
                </p>
              </div>
            </div>

            {/* Right Column: Book Details & Actions */}
            <div className="md:col-span-7 space-y-6">
              
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white leading-snug">
                  {book.title}
                </h1>
                <p className="text-base text-stone-600 dark:text-slate-300 mt-1">
                  Written by <span className="font-semibold text-slate-900 dark:text-white">{book.author}</span>
                </p>

                {/* Rating & Reviews Count */}
                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-slate-800 dark:text-slate-100">{book.rating}</span>
                  </div>
                  <span className="text-xs text-stone-400">•</span>
                  <span className="text-xs text-stone-500 dark:text-slate-400">{book.reviewsCount} verified reader reviews</span>
                  <span className="text-xs text-stone-400">•</span>
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">In Stock for shipping</span>
                </div>
              </div>

              {/* Price Banner */}
              <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-slate-800/80 border border-amber-200/80 dark:border-slate-700 flex items-center justify-between">
                <div>
                  <span className="text-xs text-stone-500 dark:text-slate-400 font-medium">Community Asking Price</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-slate-900 dark:text-white">
                      ${book.price.toFixed(2)}
                    </span>
                    <span className="text-sm text-stone-400 line-through">
                      ${book.originalPrice.toFixed(2)}
                    </span>
                    {discountPercent > 0 && (
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/80 px-2 py-0.5 rounded-full">
                        You save ${(book.originalPrice - book.price).toFixed(2)} ({discountPercent}%)
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-right text-xs text-stone-500 dark:text-slate-400">
                  <span className="block font-semibold text-slate-700 dark:text-slate-200">Condition Verified</span>
                  <span className="text-amber-600 dark:text-amber-400 font-bold">{book.condition}</span>
                </div>
              </div>

              {/* Seller Box */}
              <div className="p-4 rounded-2xl bg-stone-50 dark:bg-slate-800/50 border border-stone-200 dark:border-slate-700 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-2xl flex items-center justify-center shadow-sm">
                    {book.seller.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                        {book.seller.name}
                      </h4>
                      {book.seller.verified && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-semibold px-1.5 py-0.2 rounded-full">
                          <CheckCircle className="w-3 h-3" /> Verified Seller
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400 mt-0.5">
                      <span>★ {book.seller.rating} rating</span>
                      <span>•</span>
                      <span>{book.seller.sales} successful sales</span>
                      <span>•</span>
                      <span className="flex items-center gap-0.5"><MapPin className="w-3 h-3" />{book.seller.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Add to Cart, Buy Now, Wishlist */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onAddToCart(book)}
                  className={`flex-1 py-3 px-5 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 transition-all active:scale-95 ${
                    isInCart
                      ? 'bg-emerald-600 text-white'
                      : 'bg-amber-600 hover:bg-amber-700 text-white shadow-lg shadow-amber-600/25'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isInCart ? 'Added to Cart ✓' : 'Add to Cart'}</span>
                </button>

                <button
                  onClick={() => onBuyNow(book)}
                  className="py-3 px-6 rounded-2xl text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-stone-100 shadow-md transition-all active:scale-95"
                >
                  Instant Buy Now
                </button>

                <button
                  onClick={() => onToggleWishlist(book)}
                  className={`p-3 rounded-2xl border transition-all active:scale-95 ${
                    isWishlisted
                      ? 'bg-rose-50 border-rose-300 text-rose-600 dark:bg-rose-950/60 dark:border-rose-900 dark:text-rose-400'
                      : 'border-stone-200 dark:border-slate-700 text-stone-500 hover:bg-stone-100 dark:hover:bg-slate-800'
                  }`}
                  title={isWishlisted ? "Remove from Saved" : "Save Book"}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Details Tabs */}
              <div className="pt-4 border-t border-stone-200 dark:border-slate-800">
                <div className="flex items-center gap-4 border-b border-stone-200 dark:border-slate-800 mb-4">
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`pb-2 text-xs sm:text-sm font-semibold transition-colors border-b-2 ${
                      activeTab === 'overview'
                        ? 'border-amber-600 text-amber-600 dark:border-amber-400 dark:text-amber-400'
                        : 'border-transparent text-stone-500 hover:text-slate-800 dark:text-slate-400'
                    }`}
                  >
                    Overview & Description
                  </button>
                  <button
                    onClick={() => setActiveTab('condition')}
                    className={`pb-2 text-xs sm:text-sm font-semibold transition-colors border-b-2 ${
                      activeTab === 'condition'
                        ? 'border-amber-600 text-amber-600 dark:border-amber-400 dark:text-amber-400'
                        : 'border-transparent text-stone-500 hover:text-slate-800 dark:text-slate-400'
                    }`}
                  >
                    Seller Condition Report
                  </button>
                  <button
                    onClick={() => setActiveTab('reviews')}
                    className={`pb-2 text-xs sm:text-sm font-semibold transition-colors border-b-2 ${
                      activeTab === 'reviews'
                        ? 'border-amber-600 text-amber-600 dark:border-amber-400 dark:text-amber-400'
                        : 'border-transparent text-stone-500 hover:text-slate-800 dark:text-slate-400'
                    }`}
                  >
                    Reader Reviews
                  </button>
                </div>

                {/* Tab 1: Overview */}
                {activeTab === 'overview' && (
                  <div className="space-y-4 animate-fade-in">
                    <p className="text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
                      {book.description}
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700">
                        <span className="text-stone-400 block">Format</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{book.format}</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700">
                        <span className="text-stone-400 block">Length</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{book.pages} pages</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700">
                        <span className="text-stone-400 block">Published</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{book.publishedYear}</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700">
                        <span className="text-stone-400 block">ISBN</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200 font-mono text-[11px] truncate">{book.isbn}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 2: Condition Report */}
                {activeTab === 'condition' && (
                  <div className="space-y-4 animate-fade-in">
                    <div className="p-4 rounded-2xl bg-amber-50/50 dark:bg-slate-800 border border-amber-200/50 dark:border-slate-700 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                          Seller Condition Note:
                        </span>
                      </div>
                      <p className="text-sm text-slate-700 dark:text-slate-200 italic">
                        "{book.conditionNote || 'Clean copy, carefully kept in personal library.'}"
                      </p>
                    </div>

                    <div className="space-y-2 text-xs text-stone-600 dark:text-slate-300">
                      <p className="font-semibold text-slate-800 dark:text-white">Our 4-Point Physical Checklist:</p>
                      <ul className="space-y-1 list-disc pl-5">
                        <li>Cover & Spine: Intact and sturdy structure</li>
                        <li>Internal Pages: Zero missing pages, readable fonts</li>
                        <li>Cleanliness: Odor-free, non-smoking environment verified</li>
                        <li>Packaging: Shipped in reinforced water-resistant book wraps</li>
                      </ul>
                    </div>

                    {/* Ask seller a question */}
                    <form onSubmit={handleSendQuestion} className="pt-2">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                        Have a question for {book.seller.name}?
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={sellerQuestion}
                          onChange={(e) => setSellerQuestion(e.target.value)}
                          placeholder="e.g. Can you ship tomorrow? Any highlights?"
                          className="flex-1 px-3 py-2 text-xs bg-stone-50 dark:bg-slate-800 rounded-xl border border-stone-200 dark:border-slate-700 focus:outline-none focus:border-amber-500"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 text-xs font-semibold bg-stone-800 hover:bg-stone-900 text-white dark:bg-slate-700 dark:hover:bg-slate-600 rounded-xl shrink-0 transition-colors"
                        >
                          Send Message
                        </button>
                      </div>
                      {questionSent && (
                        <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1.5 font-medium animate-fade-in">
                          ✓ Message dispatched to {book.seller.name}! You'll receive notification when they reply.
                        </p>
                      )}
                    </form>
                  </div>
                )}

                {/* Tab 3: Reviews */}
                {activeTab === 'reviews' && (
                  <div className="space-y-3 animate-fade-in text-xs">
                    <div className="p-3 rounded-xl bg-stone-50 dark:bg-slate-800/60 border border-stone-200 dark:border-slate-700 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 dark:text-white text-base">{book.rating}</span>
                        <div className="flex text-amber-400">★★★★★</div>
                      </div>
                      <span className="text-stone-400">Verified Marketplace Orders</span>
                    </div>

                    <div className="space-y-2 pt-2">
                      <div className="p-3 rounded-xl border border-stone-100 dark:border-slate-800 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">Jessica T.</span>
                          <span className="text-stone-400 text-[10px]">3 days ago</span>
                        </div>
                        <p className="text-stone-600 dark:text-slate-300">
                          Book arrived within 2 days! Exactly as depicted in the photos, pages smelled like a real library. Very happy!
                        </p>
                      </div>

                      <div className="p-3 rounded-xl border border-stone-100 dark:border-slate-800 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">Michael K.</span>
                          <span className="text-stone-400 text-[10px]">1 week ago</span>
                        </div>
                        <p className="text-stone-600 dark:text-slate-300">
                          Saved $14 compared to bookstore retail. Great initiative for recycling books.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
