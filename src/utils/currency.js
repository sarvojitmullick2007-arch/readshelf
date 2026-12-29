/**
 * Centralized INR Currency Formatting Utility
 *
 * All prices are natively in Indian Rupees (INR).
 * No currency conversion is performed.
 * Formatted using Indian numbering system (en-IN locale).
 */

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/**
 * Format a 
 *price in INR using Indian locale.
 * e.g. 499 → "₹499", 2419 → "₹2,419"
 * @param {number} amount - Price in INR
 * @returns {string} Formatted price string with ₹ symbol and Indian commas
 */
export function formatPrice(amount) {
  if (typeof amount !== 'number' || isNaN(amount)) return '₹0';
  return inrFormatter.format(Math.round(amount));
}

/**
 * Format a price in INR using Indian locale.
 * Returns "Price unavailable" if the price is null or undefined.
 * Returns ₹0 only if the price is genuinely 0 (free book).
 *
 * @param {number|null|undefined} amount - Price in INR
 * @returns {string} Formatted price string or "Price unavailable"
 */
export function formatPriceOrUnavailable(amount) {
  if (amount === null || amount === undefined) {
    return 'Price unavailable';
  }
  return formatPrice(amount);
}

/**
 * Free shipping threshold: ₹499
 * Orders at or above this amount get free standard delivery.
 */
export const FREE_SHIPPING_THRESHOLD = 499;

/**
 * Standard shipping fee: ₹49
 * Applied to orders below the free shipping threshold.
 */
export const STANDARD_SHIPPING_FEE = 49;
