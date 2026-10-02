import React, { useState } from 'react';
import { X, Sparkles, PlusCircle, CheckCircle, Tag, DollarSign, BookOpen, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CATEGORIES, CONDITIONS } from '../data/initialBooks';

const COVER_GRADIENTS = [
  { id: 'amber', label: 'Warm Amber', class: 'from-amber-600 via-orange-500 to-amber-700' },
  { id: 'indigo', label: 'Classic Indigo', class: 'from-blue-700 via-indigo-600 to-teal-800' },
  { id: 'emerald', label: 'Forest Green', class: 'from-emerald-700 via-teal-700 to-slate-900' },
  { id: 'rose', label: 'Crimson Wine', class: 'from-rose-900 via-stone-800 to-black' },
  { id: 'slate', label: 'Midnight Obsidian', class: 'from-slate-800 via-stone-900 to-black' },
  { id: 'purple', label: 'Royal Violet', class: 'from-purple-800 via-indigo-900 to-slate-900' }
];

export default function SellBookModal({
  isOpen,
  onClose,
  onBookCreated,
  currentUser
}) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: 'Fiction',
    price: '',
    originalPrice: '',
    condition: 'Like New',
    conditionNote: '',
    format: 'Paperback',
    pages: '',
    description: '',
    sellerName: currentUser ? currentUser.name : 'Sarah M.',
    location: 'Austin, TX',
    gradient: COVER_GRADIENTS[0].class
  });

  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.author.trim()) newErrors.author = 'Author is required';
    if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = 'Valid price is required';
    if (!formData.originalPrice || parseFloat(formData.originalPrice) < parseFloat(formData.price)) {
      newErrors.originalPrice = 'Must be greater than or equal to asking price';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const priceNum = parseFloat(formData.price);
    const origPriceNum = parseFloat(formData.originalPrice) || (priceNum * 1.5);

    const newBook = {
      id: `book-${Date.now()}`,
      title: formData.title.trim(),
      author: formData.author.trim(),
      genre: formData.genre,
      price: priceNum,
      originalPrice: origPriceNum,
      rating: 5.0,
      reviewsCount: 1,
      condition: formData.condition,
      conditionNote: formData.conditionNote.trim() || 'Pre-loved book in great shape, ready for a new shelf.',
      format: formData.format,
      pages: parseInt(formData.pages, 10) || 280,
      isbn: `978-${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      publishedYear: new Date().getFullYear(),
      language: 'English',
      featured: true,
      seller: {
        name: formData.sellerName || 'You (Community Member)',
        avatar: '📚',
        verified: true,
        rating: 5.0,
        sales: 1,
        location: formData.location || 'Local Reader'
      },
      cover: {
        bgGradient: formData.gradient,
        accent: '#fde68a',
        subtitle: `Edition by ${formData.author}`,
        tagline: 'RECENTLY LISTED BY COMMUNITY'
      },
      description: formData.description.trim() || `Exciting ${formData.genre} title by ${formData.author}. Well cared for and looking for its next reader.`
    };

    // Confetti celebration for listing a book!
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // safe fallback
    }

    onBookCreated(newBook);
    onClose();
  };

  const discountPreview = formData.price && formData.originalPrice 
    ? Math.max(0, Math.round(((parseFloat(formData.originalPrice) - parseFloat(formData.price)) / parseFloat(formData.originalPrice)) * 100))
    : 0;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div 
        className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl border border-stone-200 dark:border-slate-800 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <PlusCircle className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                List Your Book for Sale
              </h2>
              <p className="text-xs text-stone-500 dark:text-slate-400">
                0% listing fee • Connect directly with readers near you
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-stone-400 hover:text-stone-700 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 sm:p-8 flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Column */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
              
              {/* Title & Author */}
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                    Book Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g. Sapiens: A Brief History of Humankind"
                    className={`w-full px-3.5 py-2.5 text-sm bg-stone-50 dark:bg-slate-800 rounded-xl border ${errors.title ? 'border-rose-500' : 'border-stone-200 dark:border-slate-700'} text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/30`}
                  />
                  {errors.title && <p className="text-xs text-rose-500 mt-1">{errors.title}</p>}
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                    Author *
                  </label>
                  <input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    placeholder="e.g. Yuval Noah Harari"
                    className={`w-full px-3.5 py-2.5 text-sm bg-stone-50 dark:bg-slate-800 rounded-xl border ${errors.author ? 'border-rose-500' : 'border-stone-200 dark:border-slate-700'} text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/30`}
                  />
                  {errors.author && <p className="text-xs text-rose-500 mt-1">{errors.author}</p>}
                </div>
              </div>

              {/* Genre & Format */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                    Genre / Category
                  </label>
                  <select
                    name="genre"
                    value={formData.genre}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-slate-800 rounded-xl border border-stone-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-amber-500"
                  >
                    {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
                      <option key={cat.id} value={cat.name}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                    Binding Format
                  </label>
                  <select
                    name="format"
                    value={formData.format}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-slate-800 rounded-xl border border-stone-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-amber-500"
                  >
                    <option value="Paperback">Paperback</option>
                    <option value="Hardcover">Hardcover</option>
                    <option value="Collector's Edition">Collector's Edition</option>
                  </select>
                </div>
              </div>

              {/* Pricing Row */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                    Your Asking Price ($) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-sm">$</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0.5"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      placeholder="12.00"
                      className={`w-full pl-7 pr-3 py-2 text-sm bg-stone-50 dark:bg-slate-800 rounded-xl border ${errors.price ? 'border-rose-500' : 'border-stone-200 dark:border-slate-700'} text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/30`}
                    />
                  </div>
                  {errors.price && <p className="text-xs text-rose-500 mt-1">{errors.price}</p>}
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                    Original Retail Price ($) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-sm">$</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0.5"
                      name="originalPrice"
                      value={formData.originalPrice}
                      onChange={handleChange}
                      placeholder="24.00"
                      className={`w-full pl-7 pr-3 py-2 text-sm bg-stone-50 dark:bg-slate-800 rounded-xl border ${errors.originalPrice ? 'border-rose-500' : 'border-stone-200 dark:border-slate-700'} text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/30`}
                    />
                  </div>
                  {errors.originalPrice && <p className="text-xs text-rose-500 mt-1">{errors.originalPrice}</p>}
                </div>
              </div>

              {/* Condition & Notes */}
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                  Book Condition
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {CONDITIONS.filter(c => c.id !== 'all').map(cond => (
                    <button
                      type="button"
                      key={cond.id}
                      onClick={() => setFormData(prev => ({ ...prev, condition: cond.id }))}
                      className={`py-2 px-2 text-xs rounded-xl font-medium border text-center transition-all ${
                        formData.condition === cond.id
                          ? 'bg-amber-100 text-amber-900 border-amber-500 dark:bg-amber-950 dark:text-amber-200'
                          : 'bg-stone-50 dark:bg-slate-800 text-stone-600 dark:text-slate-300 border-stone-200 dark:border-slate-700 hover:border-amber-300'
                      }`}
                    >
                      {cond.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                  Condition Notes (Personal inspection)
                </label>
                <input
                  type="text"
                  name="conditionNote"
                  value={formData.conditionNote}
                  onChange={handleChange}
                  placeholder="e.g. Read once on vacation, corners sharp, no highlighter marks"
                  className="w-full px-3.5 py-2 text-sm bg-stone-50 dark:bg-slate-800 rounded-xl border border-stone-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none"
                />
              </div>

              {/* Cover Color Theme Picker */}
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 block mb-1.5">
                  Choose Cover Gradient Theme
                </label>
                <div className="flex flex-wrap gap-2">
                  {COVER_GRADIENTS.map(grad => (
                    <button
                      type="button"
                      key={grad.id}
                      onClick={() => setFormData(prev => ({ ...prev, gradient: grad.class }))}
                      className={`h-8 w-10 rounded-lg bg-gradient-to-br ${grad.class} transition-transform ${
                        formData.gradient === grad.class 
                          ? 'ring-2 ring-amber-500 ring-offset-2 scale-110' 
                          : 'opacity-80 hover:opacity-100'
                      }`}
                      title={grad.label}
                    />
                  ))}
                </div>
              </div>

              {/* Seller details */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                    Your Name / Handle
                  </label>
                  <input
                    type="text"
                    name="sellerName"
                    value={formData.sellerName}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-slate-800 rounded-xl border border-stone-200 dark:border-slate-700 text-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                    City, State (for local readers)
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-slate-800 rounded-xl border border-stone-200 dark:border-slate-700 text-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-lg shadow-amber-600/25 flex items-center justify-center gap-2 active:scale-95 transition-all"
                >
                  <Sparkles className="w-4 h-4 text-amber-200" />
                  <span>Publish Listing to ReadShelf</span>
                </button>
              </div>

            </form>

            {/* Live Interactive Preview Column */}
            <div className="lg:col-span-5 flex flex-col items-center sticky top-0">
              <span className="text-xs uppercase tracking-wider font-bold text-amber-600 dark:text-amber-400 mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Live Marketplace Preview
              </span>

              {/* Book Card Preview Container */}
              <div className="w-full max-w-[280px] bg-white dark:bg-slate-900 rounded-3xl border border-stone-200 dark:border-slate-800 p-4 shadow-xl space-y-3">
                
                {/* Book Cover */}
                <div className={`w-full h-60 rounded-2xl bg-gradient-to-br ${formData.gradient} p-4 text-white flex flex-col justify-between shadow-md relative overflow-hidden`}>
                  <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-black/50 to-transparent pointer-events-none" />

                  <div className="flex items-center justify-between text-[9px] font-bold">
                    <span className="uppercase tracking-wider bg-black/40 px-2 py-0.5 rounded-full text-stone-200">
                      {formData.genre}
                    </span>
                    {discountPreview > 0 && (
                      <span className="bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full font-black">
                        Save {discountPreview}%
                      </span>
                    )}
                  </div>

                  <div className="my-auto text-center px-1">
                    <p className="text-[8px] uppercase tracking-widest text-amber-200 font-semibold mb-1">
                      READSHELF VERIFIED
                    </p>
                    <h4 className="font-display font-bold text-lg text-white leading-tight line-clamp-2">
                      {formData.title || 'Your Book Title'}
                    </h4>
                    <p className="text-xs text-stone-200 mt-1">
                      {formData.author || 'Author Name'}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[9px] text-stone-300 border-t border-white/10 pt-1.5">
                    <span>{formData.format}</span>
                    <span>{formData.condition}</span>
                  </div>
                </div>

                {/* Metadata */}
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                    {formData.title || 'Your Book Title'}
                  </h4>
                  <p className="text-xs text-stone-500">
                    by {formData.author || 'Author'}
                  </p>
                </div>

                <div className="flex items-center justify-between py-1.5 border-y border-stone-100 dark:border-slate-800 text-xs">
                  <div className="flex items-center gap-1">
                    <span>📚</span>
                    <span className="font-medium text-slate-700 dark:text-slate-300 truncate">
                      {formData.sellerName || 'You'}
                    </span>
                    <CheckCircle className="w-3 h-3 text-emerald-500 inline" />
                  </div>
                  <span className="text-stone-400 text-[10px]">{formData.location}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-lg font-black text-slate-900 dark:text-white">
                      ${formData.price ? parseFloat(formData.price).toFixed(2) : '12.00'}
                    </span>
                    {formData.originalPrice && (
                      <span className="text-xs text-stone-400 line-through ml-1.5">
                        ${parseFloat(formData.originalPrice).toFixed(2)}
                      </span>
                    )}
                  </div>
                  <span className="text-xs bg-amber-600 text-white px-3 py-1.5 rounded-xl font-bold">
                    Buy Now
                  </span>
                </div>

              </div>

              <p className="text-[11px] text-stone-400 dark:text-slate-500 mt-3 text-center">
                Buyers will see this card on ReadShelf immediately upon listing.
              </p>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
