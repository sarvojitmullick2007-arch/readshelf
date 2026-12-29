/**
 * ReadShelf API Client
 * 
 * All API calls go through Vite's dev proxy to the Express backend.
 * In production, ensure your host routes /api to the backend server.
 */

const API_BASE = '/api';

async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => null);
    const error = new Error(payload?.error || 'Service unavailable. Please try again.');
    error.status = response.status;
    throw error;
  }

  return response.json();
}

function post(path, data = {}) {
  return request('/seller/' + path, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
    body: JSON.stringify(data),
  });
}

export const api = {
  session: () => request('/seller/session'),
  authenticate: (mode, data) => post(mode, data),
  logout: () => post('logout'),
  publish: data => post('listings', data),
  myListings: () => request('/seller/listings'),
  listing: id => request('/seller/listings/' + encodeURIComponent(id)),
  // Health check
  health: () => request('/health'),

  // Books
  getBooks: async ({ page = 1, limit = 20, search, category } = {}) => {
    const params = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (search) params.set('search', search);
    if (category && category !== 'all') params.set('category', category);
    return request(`/books?${params.toString()}`);
  },

  getBookBySlug: async (slug) => {
    return request(`/books/${encodeURIComponent(slug)}`);
  },

  // Categories
  getCategories: () => request('/categories'),
};
