/**
 * Centralized INR Currency Formatting Utility
 *
 * Exchange Rate: 1 USD = ₹96.78
 * All USD prices are converted using: INR price = USD price × 96.78
 * Formatted using Indian numbering system (en-IN locale).
 */

export const USD_TO_INR_RATE = 96.78;

export function usdToInr(usd) {
  if (typeof usd !== 'number' || isNaN(usd)) return 0;
  return Number((usd * USD_TO_INR_RATE).toFixed(2));
}

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Format a price in INR using Indian locale.
 * e.g. 96.78 → "₹96.78", 2419.50 → "₹2,419.50"
 *
 * @param {number} amount - Price in INR
 * @returns {string} Formatted price string with ₹ symbol and Indian commas
 */
export function formatPrice(amount) {
  if (typeof amount !== 'number' || isNaN(amount)) return '₹0.00';
  return inrFormatter.format(amount);
}

/**
 * Free shipping threshold converted from $25.00:
 * $25.00 × 96.78 = ₹2,419.50
 */
export const FREE_SHIPPING_THRESHOLD = 2419.50;

/**
 * Standard shipping fee converted from $2.99:
 * $2.99 × 96.78 = ₹289.37
 */
export const STANDARD_SHIPPING_FEE = 289.37;
