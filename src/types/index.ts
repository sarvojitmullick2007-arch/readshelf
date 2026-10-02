export type Role = 'USER' | 'SELLER' | 'MODERATOR' | 'ADMIN';

export type BookCondition = 'NEW' | 'LIKE_NEW' | 'VERY_GOOD' | 'GOOD' | 'ACCEPTABLE';

export type ListingStatus = 
  | 'DRAFT' 
  | 'PENDING_REVIEW' 
  | 'ACTIVE' 
  | 'PAUSED' 
  | 'SOLD_OUT' 
  | 'REJECTED' 
  | 'REMOVED';

export type OrderStatus = 'PENDING' | 'PAID' | 'FAILED' | 'CANCELLED';

export type SubOrderStatus = 
  | 'PENDING' 
  | 'PAID' 
  | 'ACCEPTED' 
  | 'SHIPPED' 
  | 'DELIVERED' 
  | 'COMPLETED' 
  | 'CANCELLED' 
  | 'REFUNDED' 
  | 'DISPUTED';

export type PayoutStatus = 'HELD' | 'PROCESSING' | 'RELEASED' | 'REFUNDED' | 'CANCELLED';

export type DisputeStatus = 'OPEN' | 'UNDER_REVIEW' | 'RESOLVED_REFUND' | 'RESOLVED_REJECTED' | 'CANCELLED';

export interface CanonicalBook {
  id: string;
  title: string;
  slug: string;
  authors: string;
  isbn13?: string | null;
  isbn10?: string | null;
  description?: string | null;
  publisher?: string | null;
  language: string;
  pages?: number | null;
  publishedYear?: number | null;
  format: string;
  categoryId: string;
  categoryName?: string;
  categorySlug?: string;
  coverImage?: string | null;
  coverGradient?: string;
  offerCount: number;
  minPricePaise: number;
}

export interface SellerProfileSummary {
  id: string;
  userId: string;
  displayName: string;
  bio?: string | null;
  rating: number;
  ratingCount: number;
  salesCount: number;
  verificationStatus: 'UNVERIFIED' | 'PENDING' | 'VERIFIED' | 'REJECTED';
  shipFromState: string;
  shipFromCity: string;
  shipFromPin: string;
}

export interface SellerListing {
  id: string;
  sellerId: string;
  seller: SellerProfileSummary;
  bookId: string;
  book?: CanonicalBook;
  condition: BookCondition;
  conditionNotes?: string | null;
  pricePaise: number; // in integer paise
  mrpPaise?: number | null;
  quantity: number;
  shippingFeePaise: number;
  shipsFromState: string;
  shipsFromPin: string;
  photos: string[];
  status: ListingStatus;
  createdAt: string | Date;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email: string;
  streetAddress: string;
  landmark?: string;
  city: string;
  state: string;
  pinCode: string;
}

export interface CartItemModel {
  listingId: string;
  quantity: number;
  listing: SellerListing;
  book: CanonicalBook;
}

export interface MultiSellerCart {
  items: CartItemModel[];
  groupedBySeller: {
    sellerId: string;
    seller: SellerProfileSummary;
    items: CartItemModel[];
    subtotalPaise: number;
    shippingFeePaise: number;
    sellerTotalPaise: number;
  }[];
  subtotalPaise: number;
  shippingTotalPaise: number;
  discountPaise: number;
  totalPaise: number;
  totalSavingsPaise: number;
}

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
] as const;
