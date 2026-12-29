import React from 'react';

export default function CategoryChips({ 
  categories = [], 
  selectedGenre, 
  onSelectGenre, 
  books = []
}) {
  const getGenreCount = (genreSlug) => {
    if (genreSlug === 'all') return books.length;
    return books.filter(b => b.categorySlug?.toLowerCase() === genreSlug.toLowerCase()).length;
  };

  return (
    <section id="categories" className="section border-b border-[var(--rs-border-width)] border-[var(--rs-color-border)] bg-[var(--rs-color-surface-soft)]">
      <div className="max-w-[1152px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h2 className="text-[var(--rs-text-xl)] font-display font-bold text-[var(--rs-color-text)]">
              Category Index
            </h2>
            <p className="text-[var(--rs-text-xs)] text-[var(--rs-color-text-muted)]">
              Filter available inventory by editorial category
            </p>
          </div>
          <span className="text-[var(--rs-text-xs)] font-semibold px-3 py-1 rounded border border-[var(--rs-color-border)] bg-[var(--rs-color-surface)] text-[var(--rs-color-accent)] w-fit">
            {books.length} Listings Available
          </span>
        </div>

        {/* Scrollable button pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = (selectedGenre === 'all' && cat.slug === 'all') || 
                               (selectedGenre.toLowerCase() === cat.slug.toLowerCase());
            const count = getGenreCount(cat.slug);

            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onSelectGenre(cat.slug)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg shrink-0 select-none border border-[var(--rs-color-border)] ${
                  isSelected
                    ? 'bg-[var(--rs-color-accent)] text-white border-[var(--rs-color-accent)]'
                    : 'bg-[var(--rs-color-surface)] text-[var(--rs-color-text-soft)] hover:text-[var(--rs-color-text)] hover:border-[var(--rs-color-accent)]'
                }`}
              >
                <span className="text-[var(--rs-text-xs)] font-semibold">{cat.name}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                  isSelected 
                    ? 'bg-[var(--rs-color-bg-inverse)] text-[var(--rs-color-accent)]' 
                    : 'bg-[var(--rs-color-surface-soft)] text-[var(--rs-color-text-muted)] border border-[var(--rs-color-border)]'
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
