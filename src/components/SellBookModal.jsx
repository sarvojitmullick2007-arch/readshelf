import React, { useState } from 'react';
import { CloseIcon, PlusCircleIcon } from './icons';
import confetti from 'canvas-confetti';
import { CATEGORIES, CONDITIONS } from '../data/initialBooks';
import { formatPrice } from '../utils/currency';

const COVER_CLOTHS = [
  { id: 'amber', label: 'Saddle Brown', bgColor: 'bg-[#78350f]' },
  { id: 'indigo', label: 'Classic Navy', bgColor: 'bg-[#1e3a5f]' },
  { id: 'emerald', label: 'Deep Forest', bgColor: 'bg-[#1c3f39]' },
  { id: 'rose', label: 'Burgundy Clay', bgColor: 'bg-[#4a2e2b]' },
  { id: 'slate', label: 'Charcoal Slate', bgColor: 'bg-[#1f2937]' },
  { id: 'ochre', label: 'Antique Ochre', bgColor: 'bg-[#854d0e]' }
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
    sellerName: currentUser ? currentUser.name : 'Sarah Miller',
    location: 'Mumbai, MH',
    coverBg: COVER_CLOTHS[0].bgColor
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
    const sName = formData.sellerName || 'Verified Member';
    const sInitials = sName.substring(0, 2).toUpperCase();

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
      conditionNote: formData.conditionNote.trim() || 'Carefully stored in private library. Clean pages and solid spine binding.',
      format: formData.format,
      pages: parseInt(formData.pages, 10) || 280,
      isbn: `978-${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      publishedYear: new Date().getFullYear(),
      language: 'English',
      featured: true,
      seller: {
        name: sName,
        initials: sInitials,
        verified: true,
        rating: 5.0,
        sales: 1,
        location: formData.location || 'Local Reader'
      },
      cover: {
        bgColor: formData.coverBg,
        accent: '#fde68a',
        subtitle: `Edition by ${formData.author}`,
        tagline: 'RECENTLY LISTED BY COMMUNITY'
      },
      description: formData.description.trim() || `Exciting ${formData.genre} title by ${formData.author}. Well cared for and looking for its next reader.`
    };

    try {
      confetti({
        particleCount: 40,
        spread: 60,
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
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sell-modal-title"
    >
      <div 
        className="relative w-full max-w-4xl bg-[#faf8f5] dark:bg-[#15181d] rounded-lg border border-[#ded7c8] dark:border-[#2c333d] overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-3.5 border-b border-[#ded7c8] dark:border-[#2c333d] bg-[#f4f0e8] dark:bg-[#181b20] shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-[#ede8dd] dark:bg-[#20252c] text-[#b45309] flex items-center justify-center">
              <PlusCircleIcon size={16} />
            </div>
            <div>
              <h2 id="sell-modal-title" className="font-display font-bold text-base text-[#1c1917] dark:text-[#f4f2ed]">
                List a Book for Sale
              </h2>
              <p className="text-[11px] text-stone-500">
                0% listing fee &bull; Direct connection with verified readers
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded border border-transparent hover:border-[#ded7c8] dark:hover:border-[#2c333d] text-stone-500 hover:text-stone-900 dark:hover:text-white"
            aria-label="Close dialog"
          >
            <CloseIcon size={18} />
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
                  <label htmlFor="book-title" className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-1">
                    Book Title *
                  </label>
                  <input
                    id="book-title"
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g. Sapiens: A Brief History of Humankind"
                    className={`w-full px-3 py-2 text-xs sm:text-sm bg-[#f5f2eb] dark:bg-[#181b20] rounded border ${errors.title ? 'border-red-600' : 'border-[#ded7c8] dark:border-[#2c333d]'} text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]`}
                  />
                  {errors.title && <p className="text-xs text-red-600 mt-1">{errors.title}</p>}
                </div>

                <div>
                  <label htmlFor="book-author" className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-1">
                    Author *
                  </label>
                  <input
                    id="book-author"
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    placeholder="e.g. Yuval Noah Harari"
                    className={`w-full px-3 py-2 text-xs sm:text-sm bg-[#f5f2eb] dark:bg-[#181b20] rounded border ${errors.author ? 'border-red-600' : 'border-[#ded7c8] dark:border-[#2c333d]'} text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]`}
                  />
                  {errors.author && <p className="text-xs text-red-600 mt-1">{errors.author}</p>}
                </div>
              </div>

              {/* Genre & Format */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="book-genre" className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-1">
                    Genre / Category
                  </label>
                  <select
                    id="book-genre"
                    name="genre"
                    value={formData.genre}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-xs bg-[#f5f2eb] dark:bg-[#181b20] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]"
                  >
                    {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="book-format" className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-1">
                    Format
                  </label>
                  <select
                    id="book-format"
                    name="format"
                    value={formData.format}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-xs bg-[#f5f2eb] dark:bg-[#181b20] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]"
                  >
                    <option value="Paperback">Paperback</option>
                    <option value="Hardcover">Hardcover</option>
                    <option value="Special Edition">Special Edition</option>
                  </select>
                </div>
              </div>

              {/* Condition & Pages */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="book-condition" className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-1">
                    Condition Standard
                  </label>
                  <select
                    id="book-condition"
                    name="condition"
                    value={formData.condition}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-xs bg-[#f5f2eb] dark:bg-[#181b20] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]"
                  >
                    {CONDITIONS.filter(c => c.id !== 'all').map(cond => (
                      <option key={cond.id} value={cond.id}>{cond.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="book-pages" className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-1">
                    Page Count (optional)
                  </label>
                  <input
                    id="book-pages"
                    type="number"
                    name="pages"
                    value={formData.pages}
                    onChange={handleChange}
                    placeholder="e.g. 384"
                    className="w-full px-3 py-2 text-xs bg-[#f5f2eb] dark:bg-[#181b20] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]"
                  />
                </div>
              </div>

              {/* Pricing */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="book-price" className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-1">
                    Asking Price (INR) *
                  </label>
                  <input
                    id="book-price"
                    type="number"
                    step="0.01"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="999.00"
                    className={`w-full px-3 py-2 text-xs bg-[#f5f2eb] dark:bg-[#181b20] rounded border ${errors.price ? 'border-red-600' : 'border-[#ded7c8] dark:border-[#2c333d]'} text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]`}
                  />
                  {errors.price && <p className="text-xs text-red-600 mt-1">{errors.price}</p>}
                </div>

                <div>
                  <label htmlFor="book-orig-price" className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-1">
                    Original Retail Price *
                  </label>
                  <input
                    id="book-orig-price"
                    type="number"
                    step="0.01"
                    name="originalPrice"
                    value={formData.originalPrice}
                    onChange={handleChange}
                    placeholder="1999.00"
                    className={`w-full px-3 py-2 text-xs bg-[#f5f2eb] dark:bg-[#181b20] rounded border ${errors.originalPrice ? 'border-red-600' : 'border-[#ded7c8] dark:border-[#2c333d]'} text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]`}
                  />
                  {errors.originalPrice && <p className="text-xs text-red-600 mt-1">{errors.originalPrice}</p>}
                </div>
              </div>

              {/* Condition Note */}
              <div>
                <label htmlFor="book-cond-note" className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-1">
                  Physical Condition Disclosure
                </label>
                <textarea
                  id="book-cond-note"
                  rows={2}
                  name="conditionNote"
                  value={formData.conditionNote}
                  onChange={handleChange}
                  placeholder="Mention binding status, marks, or dust jacket inclusion..."
                  className="w-full px-3 py-2 text-xs bg-[#f5f2eb] dark:bg-[#181b20] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]"
                />
              </div>

              {/* Cover Cloth Selection (Solid cloth-bound swatches, no harsh gradients) */}
              <div>
                <span className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-2">
                  Cover Presentation Theme
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {COVER_CLOTHS.map((cloth) => (
                    <button
                      key={cloth.id}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, coverBg: cloth.bgColor }))}
                      className={`p-2 rounded text-[11px] font-medium border text-center ${
                        formData.coverBg === cloth.bgColor
                          ? 'border-[#b45309] bg-[#ede8dd] dark:bg-[#20252c] text-[#b45309] font-bold'
                          : 'border-[#ded7c8] dark:border-[#2c333d] bg-[#f5f2eb] dark:bg-[#181b20] text-stone-600 dark:text-stone-300'
                      }`}
                    >
                      <div className={`w-full h-4 rounded-sm ${cloth.bgColor} mb-1`} />
                      <span className="text-[10px] truncate block">{cloth.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded bg-[#b45309] hover:bg-[#92400e] text-[#faf8f5] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <PlusCircleIcon size={14} />
                  <span>Publish Community Listing</span>
                </button>
              </div>

            </form>

            {/* Right Column: Live Book Preview Card */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">
                Live Catalog Preview
              </span>

              <div className="w-full max-w-[260px] bg-[#faf8f5] dark:bg-[#181b20] rounded-lg border border-[#ded7c8] dark:border-[#2c333d] p-4 space-y-3">
                <div className={`w-full h-60 rounded ${formData.coverBg} p-4 text-[#faf8f5] flex flex-col justify-between border border-black/20 relative select-none`}>
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-bold uppercase bg-black/50 px-2 py-0.5 rounded border border-white/20">
                      {formData.genre}
                    </span>
                    {discountPreview > 0 && (
                      <span className="text-[9px] font-bold bg-[#faf8f5] text-[#1c1917] px-1.5 py-0.5 rounded">
                        {discountPreview}% Off
                      </span>
                    )}
                  </div>

                  <div className="my-auto text-center px-1">
                    <h3 className="font-display font-bold text-lg text-white leading-tight line-clamp-2">
                      {formData.title || 'Untitled Book'}
                    </h3>
                    <p className="text-xs text-stone-200 mt-1">
                      {formData.author || 'Author Name'}
                    </p>
                  </div>

                  <div className="flex justify-between text-[10px] text-stone-300 border-t border-white/20 pt-1.5">
                    <span>{formData.format}</span>
                    <span>{formData.condition}</span>
                  </div>
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="flex items-baseline justify-between">
                    <span className="text-lg font-bold font-display text-[#1c1917] dark:text-[#f4f2ed]">
                      {formData.price ? formatPrice(parseFloat(formData.price)) : '₹0.00'}
                    </span>
                    {formData.originalPrice && (
                      <span className="text-xs text-stone-400 line-through">
                        {formatPrice(parseFloat(formData.originalPrice))}
                      </span>
                    )}
                  </div>

                  <div className="pt-2 border-t border-[#ded7c8] dark:border-[#2c333d] flex items-center justify-between text-[11px] text-stone-500">
                    <div className="flex items-center gap-1">
                      <span className="w-4 h-4 rounded bg-[#ede8dd] dark:bg-[#20252c] text-[#78350f] text-[9px] font-bold flex items-center justify-center">
                        {(formData.sellerName || 'SE').substring(0, 2).toUpperCase()}
                      </span>
                      <span className="truncate max-w-[100px]">{formData.sellerName || 'You'}</span>
                    </div>
                    <span>{formData.location}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
