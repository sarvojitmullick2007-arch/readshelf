import { useEffect, useMemo, useRef } from 'react';
import { ChevronLeft, ChevronRight, LayoutGrid, List, Search, X } from 'lucide-react';
import BookFilterBar from './BookFilterBar';
import BookGrid from './BookGrid';
import { conditionOf, defaults, displayPrice, genreOf, prices, selectBooks, sorts } from '../lib/catalogue';
import '../styles/catalogue.css';

const perPage = 12;

export default function Catalogue({ books, categories, filters, update, isLoading, ...actions }) {
  const section = useRef(null);
  const initialLink = useRef(window.location.hash === '#catalog' || Object.keys(defaults).some(key => filters[key] !== defaults[key]));
  useEffect(() => {
    if (!isLoading && initialLink.current) {
      initialLink.current = false;
      section.current.scrollIntoView({ behavior: 'instant' });
    }
  }, [isLoading]);

  const results = useMemo(() => selectBooks(books, filters), [books, filters]);
  const pages = Math.ceil(results.length / perPage);
  const page = Math.min(filters.page, pages || 1);
  const start = (page - 1) * perPage;
  const firstPage = Math.max(1, Math.min(page - 2, pages - 4));
  const conditions = [...new Set(books.map(conditionOf).filter(Boolean))];
  const genres = Object.fromEntries(books.filter(genreOf).map(book => [genreOf(book), book.categoryName || book.genre]));
  for (const category of categories) {
    if (category.slug !== 'all' && category.slug in genres) genres[category.slug] = category.name;
  }
  const groups = [
    { key: 'genre', title: 'Genre', options: Object.fromEntries(Object.entries(genres).sort((a,b) => a[1].localeCompare(b[1]))) },
    { key: 'price', title: 'Price (INR)', options: books.some(book => displayPrice(book) != null) ? prices : {} },
    { key: 'availability', title: 'Availability', options: { available: 'Available to buy', catalogue: 'Catalogue only' } },
    { key: 'condition', title: 'Condition', options: Object.fromEntries(conditions.map(value => [value, value])) },
  ];
  const chips = groups.filter(({ key }) => filters[key] !== 'all')
    .map(({ key, options }) => [key, Object.hasOwn(options, filters[key]) ? options[filters[key]] : filters[key]]);
  if (filters.q) chips.unshift(['q', filters.q]);
  const clear = () => update({ ...defaults, view: filters.view, sort: filters.sort });
  function goTo(next) {
    update({ page: next }, { jump: true });
    section.current.focus({ preventScroll: true });
  }

  return (
    <section id="catalog" ref={section} tabIndex={-1} aria-labelledby="catalog-heading">
      <div className="catalog-wrap">
        <header className="catalog-intro">
          <div>
            <h2 id="catalog-heading">Book catalogue</h2>
            <span role="status">{isLoading ? 'Loading books...' :
              results.length + (results.length === 1 ? ' book' : ' books') + (pages > 1 ? ' \u00b7 Showing ' + (start + 1) + '\u2013' + Math.min(start + perPage, results.length) : '')}</span>
          </div>
          <label className="catalog-search"><Search size={18} />
            <input type="search" placeholder="Search title, author or ISBN" aria-label="Search catalogue"
              value={filters.q} onChange={event => update({ q: event.target.value }, { replace: !!filters.q })} />
          </label>
        </header>
        <div className="catalog-layout">
          <BookFilterBar groups={groups.filter(group => Object.keys(group.options).length)}
            filters={filters} update={update} />
          <div className="catalog-tools">
            <select aria-label="Sort books" value={filters.sort} onChange={event => update({ sort: event.target.value })}>
              {Object.entries(sorts).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
            <div>
              {[['grid', LayoutGrid], ['list', List]].map(([mode, Icon]) => (
                <button key={mode} aria-label={mode === 'grid' ? 'Grid View' : 'List View'}
                  aria-pressed={mode === filters.view} onClick={() => update({ view: mode, page })}><Icon size={17} /></button>
              ))}
            </div>
          </div>
          <div className="catalog-results" aria-busy={isLoading}>
            {chips.length > 0 && <div className="filter-chips">
              {chips.map(([key, label]) => <button key={key} aria-label={'Remove ' + label}
                onClick={() => update({ [key]: defaults[key] })}>{label} <X size={14} /></button>)}
              <button onClick={clear}>Clear all</button>
            </div>}
            <BookGrid {...actions} animateResults books={results.slice(start, start + perPage)}
              isLoading={isLoading} onResetFilters={clear} viewMode={filters.view} />
            {pages > 1 && <nav aria-label="Catalogue pages" className="catalog-pages">
              <button aria-label="Previous page" disabled={page === 1} onClick={() => goTo(page - 1)}><ChevronLeft /></button>
              {Array.from({ length: Math.min(pages, 5) }, (_, i) => firstPage + i)
                .map(n => <button key={n} aria-current={n === page ? 'page' : undefined} onClick={() => goTo(n)}>{n}</button>)}
              <button aria-label="Next page" disabled={page === pages} onClick={() => goTo(page + 1)}><ChevronRight /></button>
            </nav>}
          </div>
        </div>
      </div>
    </section>
  );
}
