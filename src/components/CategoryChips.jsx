import React from 'react';
import { CATEGORIES } from '../data/initialBooks';

export default function CategoryChips({ 
  selectedGenre, 
  onSelectGenre, 
  books 
}) {
  // Count books per genre dynamically
  const getGenreCount = (genreId) => {
    if (genreId === 'all') return books.length;
    return books.filter(b => b.genre.toLowerCase() === genreId.toLowerCase()).length;
  };

  return (
    <section id="categories" className="py-8 bg-stone-100/60 dark:bg-slate-900/40 border-b border-stone-200/60 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white">
              Explore by Category
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-slate-400">
              Browse thousands of verified community book listings by genre
            </p>
          </div>
          <span className="text-xs font-medium text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-1 rounded-full border border-amber-200 dark:border-amber-900/60 w-fit">
            {books.length} Books Available
          </span>
        </div>

        {/* Scrollable pill container with clean scroll */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isSelected = (selectedGenre === 'all' && cat.id === 'all') || 
                               (selectedGenre.toLowerCase() === cat.id.toLowerCase());
            const count = getGenreCount(cat.id);

            return (
              <button
                key={cat.id}
                onClick={() => onSelectGenre(cat.id)}
                className={`group flex items-center gap-2 px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 shrink-0 select-none ${
                  isSelected
                    ? 'bg-amber-600 text-white shadow-md shadow-amber-600/25 scale-[1.02]'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-stone-200 dark:border-slate-700 hover:border-amber-400 dark:hover:border-amber-500 hover:bg-stone-50 dark:hover:bg-slate-750'
                }`}
              >
                <span className="text-base">{cat.icon}</span>
                <span>{cat.name}</span>
                <span className={`text-[11px] px-1.5 py-0.5 rounded-full font-bold ${
                  isSelected 
                    ? 'bg-amber-700 text-amber-100' 
                    : 'bg-stone-100 dark:bg-slate-700 text-stone-500 dark:text-slate-400 group-hover:text-amber-600'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
