/**
 * ReadShelf Site Configuration
 * 
 * Central business, financial, operational and legal settings for the marketplace.
 * All monetary values are specified in integer PAISE (1 INR = 100 paise).
 * 
 * IMPORTANT: Values marked with TODO(OWNER) are placeholders and must be verified
 * by the business owner and legal/CA advisors prior to production deployment.
 */

export const siteConfig = {
  name: "ReadShelf",
  tagline: "India's Sustainable Marketplace for Pre-Loved & New Books",
  description: "Connect with verified readers and bookstores across India. Buy quality used and new books at up to 70% off retail, or turn your shelf into earnings with zero listing fees.",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  currency: {
    code: "INR",
    symbol: "₹",
    locale: "en-IN",
  },

  // Business & Legal Entity Details (Required under Consumer Protection E-Commerce Rules 2020)
  business: {
    legalEntityName: "TODO(OWNER): ReadShelf Marketplace Private Limited",
    brandName: "ReadShelf",
    cin: "TODO(OWNER): U72200MH2026PTC000000",
    gstin: "TODO(OWNER): 27AAAAA0000A1Z5", // To be updated by business owner with registered GSTIN
    registeredOffice: "TODO(OWNER): 404, Tech Park, Bandra Kurla Complex, Mumbai, Maharashtra, 400051, India",
    operationalAddress: "TODO(OWNER): 404, Tech Park, Bandra Kurla Complex, Mumbai, Maharashtra, 400051, India",
    supportEmail: "support@readshelf.in", // TODO(OWNER): Configure domain mail
    supportPhone: "+91 98765 43210", // TODO(OWNER): Register business toll-free or support number
    grievanceOfficer: {
      name: "TODO(OWNER): Rajesh Sharma",
      designation: "Grievance Officer & Nodal Officer",
      email: "grievance@readshelf.in",
      phone: "+91 98765 43211",
      address: "TODO(OWNER): 404, Tech Park, Bandra Kurla Complex, Mumbai, Maharashtra, 400051, India",
    },
  },

  // Commission & Fee Structure
  commission: {
    // ReadShelf takes a percentage fee + flat fee on successful sales
    percentage: 8.0, // 8% marketplace platform fee
    flatFeePaise: 1000, // ₹10 flat transaction processing fee (1000 paise)
    minimumCommissionPaise: 1500, // ₹15 minimum fee per sold item
    // GST on platform services (18% GST on marketplace commission fee, marked for CA review)
    platformFeeGstPercentage: 18.0, // TODO(OWNER): Verify with Chartered Accountant
  },

  // Marketplace Timelines & Windows
  operationalWindows: {
    // Number of days seller has to accept & dispatch the order before auto-cancellation & refund
    sellerDispatchWindowHours: 72, // 3 days
    // Number of days after confirmed delivery before seller payout is unlocked (if no dispute opened)
    disputeWindowDays: 7, // 7 days buyer return / condition dispute window
    payoutReleaseDaysAfterDelivery: 7, // Default 7 days hold on funds
    // Temporary stock reservation duration during buyer checkout (minutes)
    stockReservationMinutes: 15,
  },

  // Shipping Rules & Limits (in paise)
  shipping: {
    defaultFlatRatePaise: 4900, // Default ₹49 standard shipping
    freeShippingThresholdPaise: 49900, // Orders over ₹499 qualify for free shipping promotions
    maxAllowedShippingFeePaise: 15000, // Maximum allowable shipping fee per book is ₹150
    supportedCouriers: [
      "India Post (Speed Post)",
      "Delhivery",
      "Blue Dart",
      "DTDC",
      "Ekart",
      "Shadowfax",
      "XpressBees",
      "Amazon Shipping",
      "Other Registered Courier",
    ],
  },

  // Seller Limits for New Onboarding Accounts
  sellerLimits: {
    newSellerMaxActiveListings: 25,
    newSellerMaxListingValuePaise: 500000, // ₹5,000 maximum per single book for unverified new sellers
    photoRequirementMin: 2, // Non-new books must have at least 2 real photos
    photoRequirementMax: 6,
  },

  // Features Flags
  features: {
    cashOnDeliveryEnabled: false, // Default OFF per specifications
    phoneOtpVerification: true,
    isbnLookupGoogleBooks: true,
    isbnLookupOpenLibrary: true,
  },
} as const;

export type SiteConfig = typeof siteConfig;
