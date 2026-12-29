import { z } from "zod";
import { siteConfig } from "../../config/site.ts";
import { INDIAN_STATES } from "../../types/index.ts";

export const indianPinCodeRegex = /^[1-9][0-9]{5}$/;
export const indianPhoneRegex = /^[6-9]\d{9}$/;

// Listing Creation Schema
export const createListingSchema = z.object({
  title: z.string().min(2, "Book title must be at least 2 characters").max(200),
  authors: z.string().min(2, "Author name must be at least 2 characters").max(200),
  isbn: z.string().optional().refine(val => !val || /^[0-9X-]{10,17}$/i.test(val), "Invalid ISBN format"),
  genre: z.string().min(1, "Please select a category / genre"),
  format: z.enum(["Paperback", "Hardcover", "Collector's Edition", "Mass Market Paperback"]).default("Paperback"),
  condition: z.enum(["NEW", "LIKE_NEW", "VERY_GOOD", "GOOD", "ACCEPTABLE"]),
  conditionNotes: z.string().max(500, "Condition notes cannot exceed 500 characters").optional(),
  priceRupees: z.number().min(10, "Minimum price is ₹10").max(50000, "Maximum price is ₹50,000"),
  mrpRupees: z.number().min(10, "MRP must be at least ₹10").optional(),
  shippingFeeRupees: z.number().min(0, "Shipping fee cannot be negative").max(150, "Maximum shipping fee is ₹150").default(49),
  shipsFromState: z.enum(INDIAN_STATES, { message: "Please select a valid Indian state" }),
  shipsFromPin: z.string().regex(indianPinCodeRegex, "Must be a valid 6-digit Indian PIN code"),
  photos: z.array(z.string().url()).default([]),
  description: z.string().max(2000).optional(),
}).refine((data) => {
  if (data.mrpRupees && data.mrpRupees < data.priceRupees) {
    return false;
  }
  return true;
}, {
  message: "Original MRP must be greater than or equal to your selling price",
  path: ["mrpRupees"],
}).refine((data) => {
  // Non-new condition books must have at least 2 photos
  if (data.condition !== "NEW" && data.photos.length < siteConfig.sellerLimits.photoRequirementMin) {
    return false;
  }
  return true;
}, {
  message: `Pre-owned books require at least ${siteConfig.sellerLimits.photoRequirementMin} photos showing physical condition`,
  path: ["photos"],
});

export type CreateListingInput = z.infer<typeof createListingSchema>;

// Seller Onboarding Schema
export const sellerOnboardingSchema = z.object({
  displayName: z.string().trim().min(3, "Display name must be at least 3 characters").max(50),
  bio: z.string().max(500).optional(),
  phone: z.string().regex(indianPhoneRegex, "Enter a valid 10-digit Indian mobile number"),
  streetAddress: z.string().trim().min(5, "Enter complete pickup street address").max(200),
  city: z.string().trim().min(2, "Enter pickup city").max(80),
  state: z.enum(INDIAN_STATES),
  pinCode: z.string().regex(indianPinCodeRegex, "Enter valid 6-digit PIN code"),
  agreedToAgreement: z.literal(true, {
    message: "You must agree to the Seller Agreement to list books",
  }),
});

export type SellerOnboardingInput = z.infer<typeof sellerOnboardingSchema>;

// Checkout Address Schema
export const checkoutAddressSchema = z.object({
  fullName: z.string().min(2, "Enter recipient full name"),
  phone: z.string().regex(indianPhoneRegex, "Enter valid 10-digit Indian mobile number for courier SMS updates"),
  email: z.string().email("Enter valid email address for invoice & tracking"),
  streetAddress: z.string().min(5, "Enter complete delivery address (House/Flat, Street)"),
  landmark: z.string().optional(),
  city: z.string().min(2, "Enter city / district"),
  state: z.enum(INDIAN_STATES),
  pinCode: z.string().regex(indianPinCodeRegex, "Enter valid 6-digit PIN code"),
});

export type CheckoutAddressInput = z.infer<typeof checkoutAddressSchema>;

// Auth Signup Schema
export const signupSchema = z.object({
  name: z.string().min(2, "Full name must be at least 2 characters").max(60),
  email: z.string().email("Enter a valid email address"),
  password: z.string()
    .min(10, "Password must be at least 10 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export type SignupInput = z.infer<typeof signupSchema>;

// Auth Login Schema
export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export type LoginInput = z.infer<typeof loginSchema>;

// Dispute Submission Schema
export const disputeSchema = z.object({
  subOrderId: z.string(),
  reason: z.enum(["ITEM_NOT_RECEIVED", "NOT_AS_DESCRIBED", "DAMAGED_IN_TRANSIT", "WRONG_ITEM", "PIRATED_COPY"]),
  description: z.string().min(20, "Please provide a detailed description (min 20 characters)"),
  evidencePhotos: z.array(z.string().url()).min(1, "At least one evidence photo is required for condition disputes"),
});

export type DisputeInput = z.infer<typeof disputeSchema>;
