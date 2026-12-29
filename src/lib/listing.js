export const conditions = {
  LIKE_NEW: ['Like New', 'Clean pages and a firm spine. No writing or visible wear.'],
  VERY_GOOD: ['Very Good', 'Light shelf wear or a name inside. No loose pages.'],
  GOOD: ['Good', 'Creases, light notes or highlighting. All pages intact.'],
  ACCEPTABLE: ['Acceptable', 'Heavy wear, marks or repairs. All text must be readable.'],
};
export const formats = ['Paperback', 'Hardcover', "Collector's Edition", 'Mass Market Paperback'];
export const photoTypes = ['image/jpeg', 'image/png', 'image/webp'];
export const maxBytes = 3 * 1024 * 1024;
export const isbnDigits = value => value.replace(/[\s-]/g, '').toUpperCase();

export function validISBN(value) {
  const digits = isbnDigits(value);
  const long = /^(978|979)\d{10}$/.test(digits);
  if (!long && !/^\d{9}[\dX]$/.test(digits)) return false;
  const sum = [...digits].reduce((n, char, i) => {
    const weight = long ? (i % 2 ? 3 : 1) : 10 - i;
    return n + weight * (char === 'X' ? 10 : Number(char));
  }, 0);
  return sum % (long ? 10 : 11) === 0 && !/^0+$/.test(digits);
}

export function checkStep(step, data, photoCount, verified) {
  if (step === 0) {
    if (data.isbn.trim() && !validISBN(data.isbn)) return 'Check the ISBN-10 or ISBN-13, or leave it blank.';
    if (data.title.trim().length < 2 || data.author.trim().length < 2) return 'Enter a title and author of at least two characters each.';
    if (!data.genre || !formats.includes(data.format)) return 'Choose a genre and format.';
    if (data.pages && !/^[1-9]\d{0,4}$/.test(data.pages)) return 'Enter a valid page count.';
  }
  if (step === 1 && !Object.hasOwn(conditions, data.condition)) return 'Choose the condition of your copy.';
  if (step === 2 && (photoCount < 2 || photoCount > 6)) return 'Add two to six photos of your own copy.';
  if (step === 3) {
    const amount = /^\d{1,7}(\.\d{1,2})?$/;
    const limit = verified ? 50000 : 5000;
    if (!amount.test(data.price) || +data.price < 10 || +data.price > limit) return 'Enter a selling price from INR 10 to INR ' + limit + ' with up to two decimal places.';
    if (data.mrp && (!amount.test(data.mrp) || +data.mrp < +data.price)) return 'Original price must be at least the selling price.';
  }
  return '';
}
