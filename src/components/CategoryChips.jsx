import React from 'react';
import { CATEGORIES } from '../data/initialBooks';

export default function CategoryChips({ 
  selectedGenre, 
  onSelectGenre, 
  books = []
}) {
  const getGenreCount = (genreId) => {
    if (genreId === 'all') return books.length;
    return books.filter(b => b.genre.toLowerCase() === genreId.toLowerCase()).length;
  };

  return (
    <section id="categories" className="py-6 bg-[#f5f2eb] dark:bg-[#15181d] border-b border-[#ded7c8] dark:border-[#2c333d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold font-display text-[#1c1917] dark:text-[#f4f2ed]">
              Genre Index
            </h2>
            <p className="text-xs text-stone-500">
              Filter available inventory by editorial category
            </p>
          </div>
          <span className="text-xs font-semibold text-[#b45309] bg-[#ede8dd] dark:bg-[#1f242c] px-2.5 py-1 rounded border border-[#ded7c8] dark:border-[#2c333d] w-fit">
            {books.length} Listings Available
          </span>
        </div>

        {/* Scrollable button pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isSelected = (selectedGenre === 'all' && cat.id === 'all') || 
                               (selectedGenre.toLowerCase() === cat.id.toLowerCase());
            const count = getGenreCount(cat.id);

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectGenre(cat.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-semibold shrink-0 select-none border ${
                  isSelected
                    ? 'bg-[#b45309] text-[#faf8f5] border-[#b45309]'
                    : 'bg-[#faf8f5] dark:bg-[#181b20] text-stone-700 dark:text-stone-300 border-[#ded7c8] dark:border-[#2c333d] hover:border-stone-400'
                }`}
              >
                <span>{cat.name}</span>
                <span className={`text-[10px] px-1 py-0.2 rounded font-mono ${
                  isSelected 
                    ? 'bg-[#92400e] text-[#fef3c7]' 
                    : 'bg-[#ede8dd] dark:bg-[#20252c] text-stone-600 dark:text-stone-400'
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
