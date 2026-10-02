/**
 * ISBN Validation and Metadata Lookup Engine
 */

export function cleanISBN(isbn: string): string {
  return isbn.replace(/[-\s]/g, '').trim().toUpperCase();
}

export function isValidISBN10(raw: string): boolean {
  const isbn = cleanISBN(raw);
  if (!/^\d{9}[\dX]$/.test(isbn)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(isbn[i], 10) * (10 - i);
  }
  const lastChar = isbn[9];
  const lastVal = lastChar === 'X' ? 10 : parseInt(lastChar, 10);
  sum += lastVal;

  return sum % 11 === 0;
}

export function isValidISBN13(raw: string): boolean {
  const isbn = cleanISBN(raw);
  if (!/^\d{13}$/.test(isbn)) return false;

  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += parseInt(isbn[i], 10) * (i % 2 === 0 ? 1 : 3);
  }
  const checkDigit = (10 - (sum % 10)) % 10;
  return checkDigit === parseInt(isbn[12], 10);
}

export function validateISBN(raw: string): { valid: boolean; format: 'ISBN-10' | 'ISBN-13' | null; cleaned: string } {
  const cleaned = cleanISBN(raw);
  if (isValidISBN13(cleaned)) {
    return { valid: true, format: 'ISBN-13', cleaned };
  }
  if (isValidISBN10(cleaned)) {
    return { valid: true, format: 'ISBN-10', cleaned };
  }
  return { valid: false, format: null, cleaned };
}

export interface ISBNSuggestion {
  title: string;
  authors: string;
  publisher?: string;
  publishedYear?: number;
  description?: string;
  pageCount?: number;
  coverImage?: string;
  isbn13?: string;
  isbn10?: string;
}

/**
 * Server-side metadata lookup from Open Library and Google Books
 */
export async function lookupISBN(raw: string): Promise<ISBNSuggestion | null> {
  const check = validateISBN(raw);
  if (!check.valid) return null;

  const isbn = check.cleaned;

  // 1. Try Open Library API
  try {
    const res = await fetch(`https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`, {
      next: { revalidate: 86400 }, // Cache 24 hours
    });
    if (res.ok) {
      const data = await res.json();
      const bookData = data[`ISBN:${isbn}`];
      if (bookData) {
        return {
          title: bookData.title || '',
          authors: bookData.authors?.map((a: { name: string }) => a.name).join(', ') || 'Unknown Author',
          publisher: bookData.publishers?.[0]?.name,
          publishedYear: bookData.publish_date ? parseInt(bookData.publish_date.match(/\d{4}/)?.[0] || '0', 10) : undefined,
          description: typeof bookData.description === 'string' ? bookData.description : bookData.description?.value,
          pageCount: bookData.number_of_pages,
          coverImage: bookData.cover?.large || bookData.cover?.medium,
          isbn13: check.format === 'ISBN-13' ? isbn : undefined,
          isbn10: check.format === 'ISBN-10' ? isbn : undefined,
        };
      }
    }
  } catch {
    // Fall through to Google Books
  }

  // 2. Fallback to Google Books API
  try {
    const gRes = await fetch(`https://www.googleapis.com/books/v1/volumes?q=isbn:${isbn}`, {
      next: { revalidate: 86400 },
    });
    if (gRes.ok) {
      const gData = await gRes.json();
      const item = gData.items?.[0]?.volumeInfo;
      if (item) {
        return {
          title: item.title || '',
          authors: item.authors?.join(', ') || 'Unknown Author',
          publisher: item.publisher,
          publishedYear: item.publishedDate ? parseInt(item.publishedDate.substring(0, 4), 10) : undefined,
          description: item.description,
          pageCount: item.pageCount,
          coverImage: item.imageLinks?.thumbnail?.replace('http:', 'https:'),
          isbn13: check.format === 'ISBN-13' ? isbn : undefined,
          isbn10: check.format === 'ISBN-10' ? isbn : undefined,
        };
      }
    }
  } catch {
    // Ignore external fetch failure
  }

  return null;
}
