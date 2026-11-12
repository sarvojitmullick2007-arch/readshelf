import React, { useState } from 'react';
import { 
  CloseIcon, 
  StarIcon, 
  ShoppingBagIcon, 
  HeartIcon, 
  CheckCircleIcon, 
  ShieldCheckIcon, 
  MapPinIcon 
} from './icons';
import { formatPrice } from '../utils/currency';

export default function BookDetailsModal({
  book,
  onClose,
  onAddToCart,
  isInCart,
  onToggleWishlist,
  isWishlisted,
  onBuyNow
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [sellerQuestion, setSellerQuestion] = useState('');
  const [questionSent, setQuestionSent] = useState(false);

  if (!book) return null;

  const discountPercent = Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100);
  const sellerInitials = book.seller?.initials || (book.seller?.name ? book.seller.name.substring(0, 2).toUpperCase() : 'SE');
  const coverUrl = book.coverImage || (book.isbn ? `https://covers.openlibrary.org/b/isbn/${book.isbn.replace(/[^0-9]/g, '')}-L.jpg` : null);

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
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-book-title"
    >
      <div 
        className="relative w-full max-w-4xl bg-[#faf8f5] dark:bg-[#15181d] rounded-lg border border-[#ded7c8] dark:border-[#2c333d] overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Header / Close bar */}
        <div className="flex items-center justify-between px-6 py-3.5 border-b border-[#ded7c8] dark:border-[#2c333d] bg-[#f4f0e8] dark:bg-[#181b20] shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#b45309] bg-[#ede8dd] dark:bg-[#20252c] px-2.5 py-0.5 rounded border border-[#ded7c8] dark:border-[#2c333d]">
              {book.genre}
            </span>
            <span className="text-xs text-stone-500 font-mono">
              ISBN: {book.isbn}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded border border-transparent hover:border-[#ded7c8] dark:hover:border-[#2c333d] text-stone-500 hover:text-stone-900 dark:hover:text-white"
            aria-label="Close dialog"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 flex-1">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Real Book Cover Presentation */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className={`w-full max-w-[260px] h-[360px] rounded ${book.cover?.bgColor || 'bg-[#78350f]'} relative flex flex-col justify-between overflow-hidden border border-[#ded7c8] dark:border-[#2c333d] select-none`}>
                
                {coverUrl ? (
                  <img
                    src={coverUrl}
                    alt={book.title}
                    className="w-full h-full object-cover object-center"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                ) : (
                  <div className="p-5 h-full w-full flex flex-col justify-between text-[#faf8f5]">
                    <div className="text-[10px] uppercase font-bold tracking-wider text-amber-200">
                      {book.genre}
                    </div>
                    <div className="my-auto text-center px-1">
                      <h2 className="font-display font-bold text-2xl text-white leading-tight">
                        {book.title}
                      </h2>
                      <p className="text-xs text-stone-200 mt-2 font-medium">
                        {book.author}
                      </p>
                    </div>
                    <div className="flex justify-between text-xs text-stone-300 border-t border-white/20 pt-2">
                      <span>{book.format}</span>
                      <span>{book.pages} pages</span>
                    </div>
                  </div>
                )}

                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between z-10 pointer-events-none">
                  <span className="text-[10px] tracking-wider font-bold uppercase bg-black/60 px-2 py-0.5 rounded text-stone-200 border border-white/20">
                    {book.condition}
                  </span>
                  {discountPercent > 0 && (
                    <span className="text-xs font-bold bg-[#faf8f5] text-[#1c1917] px-2 py-0.5 rounded border border-[#ded7c8]">
                      {discountPercent}% OFF
                    </span>
                  )}
                </div>

              </div>

              {/* Verified Book Protection Guarantee */}
              <div className="w-full max-w-[260px] mt-4 p-3 rounded bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d] text-xs space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-400 font-bold">
                  <ShieldCheckIcon size={14} className="shrink-0" />
                  <span>Escrow Buyer Guarantee</span>
                </div>
                <p className="text-stone-500 text-[11px] leading-relaxed">
                  Full reimbursement if physical binding or markings differ from seller disclosure.
                </p>
              </div>
            </div>

            {/* Right Column: Book Details & Actions */}
            <div className="md:col-span-7 space-y-5">
              
              <div>
                <h1 id="modal-book-title" className="text-2xl sm:text-3xl font-bold font-display text-[#1c1917] dark:text-[#f4f2ed] leading-snug">
                  {book.title}
                </h1>
                <p className="text-sm text-stone-600 dark:text-stone-300 mt-1">
                  Authored by <span className="font-semibold text-[#1c1917] dark:text-[#f4f2ed]">{book.author}</span>
                </p>

                {/* Rating & Reviews Count */}
                <div className="flex items-center gap-3 mt-2 text-xs text-stone-500">
                  <div className="flex items-center gap-1 text-[#b45309]">
                    <StarIcon size={13} className="text-[#b45309]" />
                    <span className="font-bold text-[#1c1917] dark:text-[#f4f2ed]">{book.rating}</span>
                  </div>
                  <span>&bull;</span>
                  <span>{book.reviewsCount} verified reader reviews</span>
                  <span>&bull;</span>
                  <span className="font-semibold text-emerald-800 dark:text-emerald-400">Available for Dispatch</span>
                </div>
              </div>

              {/* Price Banner */}
              <div className="p-4 rounded bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d] flex items-center justify-between">
                <div>
                  <span className="text-xs text-stone-500 font-medium">Community Asking Price</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-bold font-display text-[#1c1917] dark:text-[#f4f2ed]">
                      {formatPrice(book.price)}
                    </span>
                    <span className="text-xs text-stone-400 line-through">
                      {formatPrice(book.originalPrice)}
                    </span>
                    {discountPercent > 0 && (
                      <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-800 px-2 py-0.5 rounded">
                        Save {discountPercent}%
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-right text-xs">
                  <span className="block text-stone-500">Condition Grade</span>
                  <span className="text-[#b45309] font-bold">{book.condition}</span>
                </div>
              </div>

              {/* Seller Box */}
              <div className="p-3.5 rounded bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-[#ede8dd] dark:bg-[#20252c] text-[#78350f] dark:text-[#fde68a] font-bold text-xs flex items-center justify-center">
                    {sellerInitials}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-bold text-[#1c1917] dark:text-[#f4f2ed] text-xs">
                        {book.seller.name}
                      </h4>
                      {book.seller.verified && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold px-1.5 py-0.2 rounded border border-emerald-300 dark:border-emerald-800">
                          <CheckCircleIcon size={11} /> Verified Seller
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-stone-500 mt-0.5">
                      <span>Rating: {book.seller.rating}</span>
                      <span>&bull;</span>
                      <span>{book.seller.sales} sales</span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-0.5"><MapPinIcon size={11} />{book.seller.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Add to Cart, Buy Now, Wishlist */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onAddToCart(book)}
                  className={`flex-1 py-2.5 px-4 rounded text-xs font-semibold flex items-center justify-center gap-2 ${
                    isInCart
                      ? 'bg-emerald-800 text-white'
                      : 'bg-[#b45309] hover:bg-[#92400e] text-[#faf8f5]'
                  }`}
                >
                  <ShoppingBagIcon size={14} />
                  <span>{isInCart ? 'In Cart' : 'Add to Cart'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onBuyNow(book)}
                  className="py-2.5 px-5 rounded text-xs font-semibold bg-[#1c1917] hover:bg-[#2c2724] text-[#faf8f5] dark:bg-[#f4f2ed] dark:text-[#121417]"
                >
                  Instant Checkout
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(book)}
                  className={`p-2.5 rounded border ${
                    isWishlisted
                      ? 'bg-[#991b1b] text-white border-[#991b1b]'
                      : 'border-[#ded7c8] dark:border-[#2c333d] text-stone-500 hover:bg-[#ede8dd] dark:hover:bg-[#20252c]'
                  }`}
                  title={isWishlisted ? "Remove from Saved" : "Save Book"}
                  aria-label="Wishlist toggle"
                >
                  <HeartIcon size={16} filled={isWishlisted} />
                </button>
              </div>

              {/* Details Tabs */}
              <div className="pt-3 border-t border-[#ded7c8] dark:border-[#2c333d]">
                <div className="flex items-center gap-4 border-b border-[#ded7c8] dark:border-[#2c333d] mb-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('overview')}
                    className={`pb-1.5 text-xs font-semibold border-b-2 ${
                      activeTab === 'overview'
                        ? 'border-[#b45309] text-[#b45309]'
                        : 'border-transparent text-stone-500 hover:text-stone-800 dark:hover:text-stone-200'
                    }`}
                  >
                    Overview & Description
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('condition')}
                    className={`pb-1.5 text-xs font-semibold border-b-2 ${
                      activeTab === 'condition'
                        ? 'border-[#b45309] text-[#b45309]'
                        : 'border-transparent text-stone-500 hover:text-stone-800 dark:hover:text-stone-200'
                    }`}
                  >
                    Seller Condition Report
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('reviews')}
                    className={`pb-1.5 text-xs font-semibold border-b-2 ${
                      activeTab === 'reviews'
                        ? 'border-[#b45309] text-[#b45309]'
                        : 'border-transparent text-stone-500 hover:text-stone-800 dark:hover:text-stone-200'
                    }`}
                  >
                    Reader Reviews
                  </button>
                </div>

                {/* Tab 1: Overview */}
                {activeTab === 'overview' && (
                  <div className="space-y-3">
                    <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                      {book.description}
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
                      <div className="p-2 rounded bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d]">
                        <span className="text-stone-500 block text-[10px] uppercase font-bold">Format</span>
                        <span className="font-semibold text-[#1c1917] dark:text-[#f4f2ed]">{book.format}</span>
                      </div>
                      <div className="p-2 rounded bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d]">
                        <span className="text-stone-500 block text-[10px] uppercase font-bold">Length</span>
                        <span className="font-semibold text-[#1c1917] dark:text-[#f4f2ed]">{book.pages} pages</span>
                      </div>
                      <div className="p-2 rounded bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d]">
                        <span className="text-stone-500 block text-[10px] uppercase font-bold">Published</span>
                        <span className="font-semibold text-[#1c1917] dark:text-[#f4f2ed]">{book.publishedYear}</span>
                      </div>
                      <div className="p-2 rounded bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d]">
                        <span className="text-stone-500 block text-[10px] uppercase font-bold">Language</span>
                        <span className="font-semibold text-[#1c1917] dark:text-[#f4f2ed]">{book.language || 'English'}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 2: Condition Report */}
                {activeTab === 'condition' && (
                  <div className="space-y-3">
                    <div className="p-3 rounded bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d] space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#b45309]">
                        Seller Condition Note:
                      </span>
                      <p className="text-xs text-[#1c1917] dark:text-[#f4f2ed] italic">
                        "{book.conditionNote || 'Clean copy, carefully kept in personal library.'}"
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 rounded bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d]">
                        <span className="text-stone-500 text-[10px] block font-bold uppercase">Spine Binding</span>
                        <span className="font-semibold text-[#1c1917] dark:text-[#f4f2ed]">Intact and Tight</span>
                      </div>
                      <div className="p-2 rounded bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d]">
                        <span className="text-stone-500 text-[10px] block font-bold uppercase">Page Annotations</span>
                        <span className="font-semibold text-[#1c1917] dark:text-[#f4f2ed]">Zero Highlighting</span>
                      </div>
                    </div>

                    {/* Ask seller a question */}
                    <form onSubmit={handleSendQuestion} className="pt-1">
                      <label htmlFor="seller-inquiry" className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-1">
                        Inquire with {book.seller.name}:
                      </label>
                      <div className="flex gap-2">
                        <input
                          id="seller-inquiry"
                          type="text"
                          value={sellerQuestion}
                          onChange={(e) => setSellerQuestion(e.target.value)}
                          placeholder="Ask about edition details, packaging, or dispatch..."
                          className="flex-1 px-3 py-1.5 text-xs bg-[#f5f2eb] dark:bg-[#181b20] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]"
                        />
                        <button
                          type="submit"
                          className="px-3 py-1.5 text-xs font-semibold bg-[#1c1917] text-[#faf8f5] dark:bg-[#2c333d] rounded shrink-0"
                        >
                          Send Inquiry
                        </button>
                      </div>
                      {questionSent && (
                        <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-1 font-medium">
                          Message dispatched to {book.seller.name}. Responses will be relayed to your account inbox.
                        </p>
                      )}
                    </form>
                  </div>
                )}

                {/* Tab 3: Reviews */}
                {activeTab === 'reviews' && (
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d] flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-[#1c1917] dark:text-[#f4f2ed]">{book.rating}</span>
                        <div className="flex text-[#b45309] gap-0.5">
                          {[1, 2, 3, 4, 5].map(i => (
                            <StarIcon key={i} size={11} filled={true} />
                          ))}
                        </div>
                      </div>
                      <span className="text-stone-500">Verified Marketplace Orders</span>
                    </div>

                    <div className="space-y-2 pt-1">
                      <div className="p-2.5 rounded border border-[#ded7c8] dark:border-[#2c333d] space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-[#1c1917] dark:text-[#f4f2ed]">Jessica T.</span>
                          <span className="text-stone-400 text-[10px]">3 days ago</span>
                        </div>
                        <p className="text-stone-600 dark:text-stone-300">
                          Book arrived within 2 days. Exactly as depicted in the photos, pages in crisp condition.
                        </p>
                      </div>

                      <div className="p-2.5 rounded border border-[#ded7c8] dark:border-[#2c333d] space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-[#1c1917] dark:text-[#f4f2ed]">Michael K.</span>
                          <span className="text-stone-400 text-[10px]">1 week ago</span>
                        </div>
                        <p className="text-stone-600 dark:text-stone-300">
                          Saved over 50% compared to new bookstore copies. Great condition verification.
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
