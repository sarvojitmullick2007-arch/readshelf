import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogueURL, conditionOf, defaults, displayPrice, offerPrice, readCatalogue, selectBooks } from './catalogue.js';

const books = [
  { title: 'Sky', author: 'Jane Lee', genre: 'Science', isbn13: '9780140268867', offerCount: 0, retailPrice: 400, condition: 'Like New' },
  { title: 'Ocean', genre: 'Science', offerCount: 2, minPricePaise: 25000, retailPrice: 600 },
  { title: 'Desert', genre: 'Fiction', price: 200, condition: 'Good', listingDetails: {} },
  { title: 'Forest', genre: 'Fiction', offerCount: 0 },
];
const select = criteria => selectBooks(books, { ...defaults, ...criteria }).map(book => book.title);

test('combines normalized ISBN, title or author with genre and price', () => {
  for (const q of ['978-0140 268867', 'sky', 'JANE LEE']) {
    assert.deepEqual(select({ q, genre: 'science', price: '250-400' }), ['Sky']);
  }
  assert.deepEqual(select({ genre: 'science', price: 'under-250' }), []);
});

test('distinguishes reference prices, offers, local condition and unavailable records', () => {
  assert.equal(conditionOf(books[0]), null);
  assert.equal(offerPrice(books[0]), null);
  assert.equal(displayPrice(books[1]), 250);
  assert.deepEqual(select({ availability: 'catalogue' }), ['Sky', 'Forest']);
  assert.deepEqual(select({ availability: 'available', condition: 'Good' }), ['Desert']);
  assert.deepEqual(select({ price: '250-400' }), ['Sky', 'Ocean']);
});

test('keeps missing prices last and preserves newest-first input order', () => {
  assert.deepEqual(select({ sort: 'price-high' }), ['Sky', 'Ocean', 'Desert', 'Forest']);
  assert.deepEqual(select({ sort: 'price-low' }), ['Desert', 'Ocean', 'Sky', 'Forest']);
  assert.deepEqual(select({ sort: 'title-az' }), ['Desert', 'Forest', 'Ocean', 'Sky']);
  assert.deepEqual(select({ sort: 'recent' }), ['Sky', 'Ocean', 'Desert', 'Forest']);
});

test('round-trips catalogue state and rejects invalid paging and sort options', () => {
  const state = { ...defaults, q: 'A & B', page: 3, genre: 'fiction', sort: 'price-low', view: 'list', availability: 'available' };
  assert.deepEqual(readCatalogue(new URL(catalogueURL(state), 'http://localhost').search), state);
  assert.deepEqual(readCatalogue('?page=-1&sort=unknown'), defaults);
});
