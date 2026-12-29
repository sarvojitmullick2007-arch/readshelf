/**
 * ReadShelf Currency & Financial Calculation Utilities
 * 
 * Strict rule: All prices in storage, DB, and state are integer PAISE (100 paise = ₹1).
 * Never use floating point math for currency calculations.
 */

import { siteConfig } from "@/config/site";

export function formatINR(paise: number, options?: { showPaise?: boolean }): string {
  const rupees = paise / 100;
  const hasPaise = paise % 100 !== 0 || options?.showPaise;

  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: hasPaise ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(rupees);

  return formatted;
}

export function paiseToRupees(paise: number): number {
  return paise / 100;
}

export function rupeesToPaise(rupees: number): number {
  return Math.round(rupees * 100);
}

export interface CommissionCalculation {
  itemPricePaise: number;
  percentageFeePaise: number;
  flatFeePaise: number;
  totalCommissionPaise: number;
  platformGstPaise: number;
  totalDeductionPaise: number;
  sellerNetPayoutPaise: number;
}

/**
 * Calculates marketplace commission and seller net payout.
 * Commission = (Price * percentage) + flatFee, subject to minimumCommission.
 */
export function calculateCommission(
  pricePaise: number,
  shippingFeePaise: number = 0
): CommissionCalculation {
  const percentageFee = Math.round((pricePaise * siteConfig.commission.percentage) / 100);
  const rawCommission = percentageFee + siteConfig.commission.flatFeePaise;
  const totalCommission = Math.max(rawCommission, siteConfig.commission.minimumCommissionPaise);

  // 18% GST applicable on the platform service fee (TODO: Verify with CA)
  const platformGst = Math.round((totalCommission * siteConfig.commission.platformFeeGstPercentage) / 100);
  const totalDeduction = totalCommission + platformGst;

  // Seller receives item price + shipping fee collected from buyer, minus platform commission deduction
  const sellerNetPayout = Math.max(0, (pricePaise + shippingFeePaise) - totalDeduction);

  return {
    itemPricePaise: pricePaise,
    percentageFeePaise: percentageFee,
    flatFeePaise: siteConfig.commission.flatFeePaise,
    totalCommissionPaise: totalCommission,
    platformGstPaise: platformGst,
    totalDeductionPaise: totalDeduction,
    sellerNetPayoutPaise: sellerNetPayout,
  };
}

export function calculateDiscountPercent(mrpPaise?: number | null, pricePaise?: number): number {
  if (!mrpPaise || !pricePaise || mrpPaise <= pricePaise) return 0;
  return Math.round(((mrpPaise - pricePaise) / mrpPaise) * 100);
}

export function formatDate(date: string | Date | number): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date));
}

/**
 * Format a price in paise for display.
 * Returns "Price unavailable" if the price is null or undefined.
 * Returns ₹0 only if the price is genuinely 0 (free book).
 */
export function formatPriceOrUnavailable(paise: number | null | undefined): string {
  if (paise === null || paise === undefined) {
    return 'Price unavailable';
  }
  return formatPrice(paise);
}

/**
 * Check if a price value is genuinely missing (null or undefined).
 * A price of 0 is considered valid (free book), not missing.
 */
export function isPriceMissing(paise: number | null | undefined): boolean {
  return paise === null || paise === undefined;
}
