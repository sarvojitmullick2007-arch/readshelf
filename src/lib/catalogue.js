export const defaults = {
  q: '', genre: 'all', price: 'all', condition: 'all', availability: 'all',
  sort: 'featured', view: 'grid', page: 1,
};

export const sorts = {
  featured: 'Featured first', recent: 'Recently added', 'title-az': 'Title A to Z',
  'price-low': 'Price: low to high', 'price-high': 'Price: high to low',
};
export const prices = {
  'under-250': 'Under \u20b9250', '250-400': '\u20b9250 to \u20b9400', 'over-400': 'Over \u20b9400',
};

export function readCatalogue(search = window.location.search) {
  const params = new URLSearchParams(search);
  const state = { ...defaults };
  for (const key of Object.keys(state)) state[key] = params.get(key) || state[key];
  state.page = Math.max(1, parseInt(state.page, 10) || 1);
  if (!Object.hasOwn(sorts, state.sort)) state.sort = defaults.sort;
  if (!Object.hasOwn(prices, state.price)) state.price = 'all';
  if (!['available', 'catalogue'].includes(state.availability)) state.availability = 'all';
  if (state.view !== 'list') state.view = 'grid';
  return state;
}

export function catalogueURL(state) {
  const params = new URLSearchParams();
  for (const key of Object.keys(defaults)) {
    if (state[key] !== defaults[key]) params.set(key, state[key]);
  }
  return '/' + (params.size ? '?' + params : '') + '#catalog';
}

export function offerPrice(book) {
  if (book.listingDetails && book.price > 0) return book.price;
  if (book.offerCount > 0 && book.minPricePaise > 0) return book.minPricePaise / 100;
  return null;
}

export const displayPrice = book => offerPrice(book) ?? book.retailPrice ?? null;
export const conditionOf = book => (book.listingDetails || book.listingId) ? book.condition : null;
export const genreOf = book => book.categorySlug || book.genre?.toLowerCase().replaceAll(' ', '-');

export function selectBooks(books, filters) {
  const query = filters.q.trim().toLowerCase();
  const isbn = query.replace(/[\s-]/g, '');
  const results = books.filter(book => {
    if (filters.genre !== 'all' && genreOf(book) !== filters.genre) return false;
    if (filters.condition !== 'all' && conditionOf(book) !== filters.condition) return false;
    const available = offerPrice(book) !== null;
    if (filters.availability !== 'all' && available !== (filters.availability === 'available')) return false;
    const price = displayPrice(book);
    if (filters.price !== 'all' && price == null) return false;
    if (filters.price === 'under-250' && price >= 250) return false;
    if (filters.price === '250-400' && (price < 250 || price > 400)) return false;
    if (filters.price === 'over-400' && price <= 400) return false;
    return !query || [book.title, book.author, book.genre, book.description].some(text => text?.toLowerCase().includes(query))
      || (isbn && [book.isbn13, book.isbn10, book.isbn].some(value =>
        value && String(value).toLowerCase().replace(/[\s-]/g, '').includes(isbn)));
  });
  if (filters.sort === 'featured') results.sort((a,b) => Number(!!b.featured) - Number(!!a.featured));
  if (filters.sort === 'title-az') results.sort((a,b) => a.title.localeCompare(b.title));
  if (filters.sort.startsWith('price-')) {
    const direction = filters.sort === 'price-low' ? 1 : -1;
    results.sort((a,b) => {
      const x = displayPrice(a), y = displayPrice(b);
      if (x == null || y == null) return Number(x == null) - Number(y == null);
      return direction * (x - y);
    });
  }
  // The API and newly listed books are already newest first.
  return results;
}
