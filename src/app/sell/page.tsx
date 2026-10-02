"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  PlusCircle, 
  Search, 
  BookOpen, 
  Camera, 
  DollarSign, 
  Truck, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  Info, 
  Sparkles, 
  X, 
  AlertCircle,
  ArrowRight
} from "lucide-react";
import { DEMO_BOOKS, DEMO_CATEGORIES } from "@/data/seedData";
import { BookCondition, INDIAN_STATES } from "@/types";
import { formatINR, calculateCommission } from "@/lib/formatters";
import { validateISBN } from "@/lib/isbn";
import { siteConfig } from "@/config/site";
import confetti from "canvas-confetti";

const CONDITION_INFO: Record<BookCondition, { title: string; desc: string }> = {
  NEW: {
    title: "Brand New",
    desc: "Unread, unblemished, publisher direct or pristine shrink-wrapped copy.",
  },
  LIKE_NEW: {
    title: "Like New",
    desc: "Read gently once. Pristine spine, no creases, marks, or page folds.",
  },
  VERY_GOOD: {
    title: "Very Good",
    desc: "Minimal shelf wear. Tight binding, clean pages, no major tears or markings.",
  },
  GOOD: {
    title: "Good",
    desc: "Readable copy with minor spine creasing, neat annotations, or modest edge wear.",
  },
  ACCEPTABLE: {
    title: "Acceptable",
    desc: "Complete readable text with heavy spine creases, tanning, or cover wear. All pages intact.",
  },
};

function SellBookFormContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // URL query pre-fills
  const initialIsbn = searchParams.get("isbn") || "";
  const initialTitle = searchParams.get("title") || "";
  const initialBookId = searchParams.get("bookId") || "";

  // Step state
  const [searchQuery, setSearchQuery] = useState(initialTitle || initialIsbn);
  const [selectedBook, setSelectedBook] = useState<any | null>(null);
  const [isCustomBook, setIsCustomBook] = useState(false);

  // Form Fields
  const [title, setTitle] = useState(initialTitle);
  const [authors, setAuthors] = useState("");
  const [isbn, setIsbn] = useState(initialIsbn);
  const [categoryId, setCategoryId] = useState("cat-fiction");
  const [format, setFormat] = useState("Paperback");
  const [condition, setCondition] = useState<BookCondition>("LIKE_NEW");
  const [conditionNotes, setConditionNotes] = useState("");
  const [priceRupees, setPriceRupees] = useState<number>(250);
  const [mrpRupees, setMrpRupees] = useState<number>(499);
  const [shippingFeeRupees, setShippingFeeRupees] = useState<number>(49);
  const [sellerName, setSellerName] = useState("");
  const [shipState, setShipState] = useState<string>("Maharashtra");
  const [shipCity, setShipCity] = useState("Mumbai");
  const [shipPin, setShipPin] = useState("400001");
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Photos state
  const [photos, setPhotos] = useState<string[]>([
    "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&auto=format&fit=crop&q=80",
  ]);
  const [newPhotoUrl, setNewPhotoUrl] = useState("");

  // Submission state
  const [submittedListing, setSubmittedListing] = useState<any | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize from query if present
  useEffect(() => {
    if (initialBookId) {
      const match = DEMO_BOOKS.find((b) => b.id === initialBookId);
      if (match) {
        setSelectedBook(match);
        setTitle(match.title);
        setAuthors(match.authors);
        setIsbn(match.isbn13 || "");
        setCategoryId(match.categoryId);
      }
    } else if (initialTitle) {
      const match = DEMO_BOOKS.find((b) => b.title.toLowerCase().includes(initialTitle.toLowerCase()));
      if (match) {
        setSelectedBook(match);
        setTitle(match.title);
        setAuthors(match.authors);
        setIsbn(match.isbn13 || "");
        setCategoryId(match.categoryId);
      }
    }
  }, [initialBookId, initialTitle]);

  // Catalog book search matching
  const matchingBooks = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    return DEMO_BOOKS.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.authors.toLowerCase().includes(q) ||
        (b.isbn13 && b.isbn13.includes(q))
    ).slice(0, 5);
  }, [searchQuery]);

  const handleSelectBook = (book: any) => {
    setSelectedBook(book);
    setTitle(book.title);
    setAuthors(book.authors);
    setIsbn(book.isbn13 || "");
    setCategoryId(book.categoryId);
    setIsCustomBook(false);
  };

  const handleUseCustomBook = () => {
    setSelectedBook(null);
    setIsCustomBook(true);
    setTitle(searchQuery);
  };

  // Live Payout Calculation
  const commissionCalc = useMemo(() => {
    const pricePaise = (priceRupees || 0) * 100;
    const shipPaise = (shippingFeeRupees || 0) * 100;
    return calculateCommission(pricePaise, shipPaise);
  }, [priceRupees, shippingFeeRupees]);

  const handleAddPhoto = () => {
    if (newPhotoUrl.trim()) {
      setPhotos((prev) => [...prev, newPhotoUrl.trim()]);
      setNewPhotoUrl("");
    }
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);

    const errs: string[] = [];

    if (!title.trim()) errs.push("Book title is required.");
    if (!authors.trim()) errs.push("Author name is required.");
    if (priceRupees <= 0) errs.push("Selling price must be greater than ₹0.");
    if (mrpRupees && mrpRupees < priceRupees) {
      errs.push("MRP must be greater than or equal to selling price.");
    }
    if (condition !== "NEW" && photos.length < siteConfig.sellerLimits.photoRequirementMin) {
      errs.push(`Please provide at least ${siteConfig.sellerLimits.photoRequirementMin} photos showing the physical condition of the book.`);
    }
    if (!shipPin || !/^[1-9][0-9]{5}$/.test(shipPin)) {
      errs.push("Please provide a valid 6-digit Indian PIN code for courier pickup.");
    }
    if (!sellerName.trim()) {
      errs.push("Please enter your display name / seller name.");
    }
    if (!agreedToTerms) {
      errs.push("You must accept the ReadShelf Seller Agreement and Indian E-Commerce compliance terms.");
    }

    if (errs.length > 0) {
      setErrors(errs);
      window.scrollTo({ top: 100, behavior: "smooth" });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);

      const newListing = {
        id: `listing-${Date.now()}`,
        title,
        authors,
        isbn,
        condition,
        conditionNotes,
        priceRupees,
        mrpRupees,
        shippingFeeRupees,
        sellerName,
        shipCity,
        shipState,
        shipPin,
        photos,
        createdAt: new Date().toISOString(),
      };

      setSubmittedListing(newListing);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // Ignored
      }
    }, 700);
  };

  return (
    <div className="py-8 sm:py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Title & Introduction */}
      <div>
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>ZERO LISTING FEE MARKETPLACE</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-[var(--text-dark)]">
          List a Book for Sale
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1.5 max-w-2xl">
          Connect with readers across India. List your pre-owned novels, academic texts, or store copies in 60 seconds with instant escrow protection.
        </p>
      </div>

      {submittedListing ? (
        /* Confirmation State */
        <div className="p-8 sm:p-12 rounded-3xl bg-[var(--surface-card)] border border-emerald-500/30 text-center space-y-6 shadow-xl animate-fade-in">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[var(--text-dark)]">
              Your Book is Listed Live!
            </h2>
            <p className="text-sm text-[var(--text-secondary)] max-w-lg mx-auto">
              "{submittedListing.title}" by {submittedListing.authors} is now visible to buyers across India at{" "}
              <span className="font-bold text-[var(--text-dark)]">{formatINR(submittedListing.priceRupees * 100)}</span>.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[var(--surface-muted)] max-w-md mx-auto text-left text-xs space-y-2 border border-[var(--border)]">
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">Listing ID:</span>
              <span className="font-mono font-bold text-[var(--text-dark)]">{submittedListing.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">Condition:</span>
              <span className="font-semibold text-amber-600">{submittedListing.condition.replace("_", " ")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">Dispatch From:</span>
              <span className="font-semibold text-[var(--text-dark)]">{submittedListing.shipCity}, {submittedListing.shipState} ({submittedListing.shipPin})</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">Estimated Net Payout:</span>
              <span className="font-bold text-emerald-600">{formatINR(commissionCalc.sellerNetPayoutPaise)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/books"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-xs transition-colors"
            >
              Browse Marketplace Catalog
            </Link>
            <button
              type="button"
              onClick={() => {
                setSubmittedListing(null);
                setSelectedBook(null);
                setSearchQuery("");
                setTitle("");
                setAuthors("");
                setIsbn("");
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-xl border border-[var(--border)] text-[var(--text-dark)] hover:bg-[var(--surface-muted)] font-bold text-sm transition-colors"
            >
              List Another Book
            </button>
          </div>
        </div>
      ) : (
        /* Multi-Step Form */
        <form onSubmit={handleFormSubmit} className="space-y-8">
          
          {/* Validation Errors Notice */}
          {errors.length > 0 && (
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-400 space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>Please correct the following before publishing:</span>
              </div>
              <ul className="list-disc list-inside text-xs space-y-1">
                {errors.map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Section 1: Book Lookup / Selection */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[var(--surface-card)] border border-[var(--border)] space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-sm">
                1
              </div>
              <div>
                <h2 className="text-lg font-bold font-display text-[var(--text-dark)]">
                  Identify Your Book
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Search by Title, Author, or 10/13-digit ISBN for fast catalog match
                </p>
              </div>
            </div>

            {/* Search Input */}
            {!selectedBook && !isCustomBook && (
              <div className="space-y-3">
                <div className="relative">
                  <Search className="w-5 h-5 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search e.g. 'Atomic Habits' or '9781847941831'..."
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-dark)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-2xs"
                  />
                </div>

                {/* Suggestions List */}
                {matchingBooks.length > 0 && (
                  <div className="border border-[var(--border)] rounded-2xl bg-[var(--surface)] divide-y divide-[var(--border)] overflow-hidden shadow-xs">
                    {matchingBooks.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => handleSelectBook(b)}
                        className="w-full p-3.5 flex items-center justify-between text-left hover:bg-[var(--surface-muted)] transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-12 rounded bg-gradient-to-tr ${b.coverGradient || "from-amber-700 to-stone-900"} flex flex-col justify-end p-1 text-[7px] text-white font-bold leading-none`}>
                            {b.categoryName?.slice(0, 4)}
                          </div>
                          <div>
                            <div className="text-sm font-bold text-[var(--text-dark)] group-hover:text-amber-600 transition-colors">
                              {b.title}
                            </div>
                            <div className="text-xs text-[var(--text-muted)]">
                              By {b.authors} • ISBN: {b.isbn13 || "N/A"}
                            </div>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-amber-600 group-hover:underline">
                          Select This Book →
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {searchQuery.trim().length > 2 && (
                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={handleUseCustomBook}
                      className="text-xs font-semibold text-amber-600 hover:underline"
                    >
                      Cannot find your book? Enter details manually →
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Selected Book Confirmation Display */}
            {selectedBook && (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-14 rounded-md bg-gradient-to-tr ${selectedBook.coverGradient || "from-amber-700 to-stone-900"} flex flex-col justify-end p-1 text-[8px] text-white font-bold`}>
                    {selectedBook.categoryName}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                      Catalog Match
                    </span>
                    <h3 className="text-sm font-bold text-[var(--text-dark)] leading-snug">
                      {selectedBook.title}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">
                      By {selectedBook.authors}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedBook(null);
                    setIsCustomBook(false);
                  }}
                  className="text-xs font-bold text-[var(--text-muted)] hover:text-rose-500 p-1 transition-colors"
                >
                  Change
                </button>
              </div>
            )}

            {/* Manual Book Metadata Fields */}
            {(isCustomBook || !selectedBook) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="sm:col-span-2 space-y-1">
                  <label className="block text-xs font-semibold text-[var(--text-dark)]">
                    Book Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. The White Tiger"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[var(--text-dark)]">
                    Author(s) *
                  </label>
                  <input
                    type="text"
                    required
                    value={authors}
                    onChange={(e) => setAuthors(e.target.value)}
                    placeholder="e.g. Aravind Adiga"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[var(--text-dark)]">
                    ISBN-13 or ISBN-10 (optional)
                  </label>
                  <input
                    type="text"
                    value={isbn}
                    onChange={(e) => setIsbn(e.target.value)}
                    placeholder="9780000000000"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[var(--text-dark)]">
                    Category *
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                  >
                    {DEMO_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[var(--text-dark)]">
                    Format *
                  </label>
                  <select
                    value={format}
                    onChange={(e) => setFormat(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                  >
                    <option value="Paperback">Paperback</option>
                    <option value="Hardcover">Hardcover</option>
                    <option value="Mass Market Paperback">Mass Market Paperback</option>
                    <option value="Collector's Edition">Collector's Edition</option>
                  </select>
                </div>
              </div>
            )}

          </div>

          {/* Section 2: Book Condition & Honest Disclosure */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[var(--surface-card)] border border-[var(--border)] space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-sm">
                2
              </div>
              <div>
                <h2 className="text-lg font-bold font-display text-[var(--text-dark)]">
                  Physical Condition
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Honest descriptions ensure smooth payouts and prevent buyer returns
                </p>
              </div>
            </div>

            {/* Condition Radio Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {(["NEW", "LIKE_NEW", "VERY_GOOD", "GOOD", "ACCEPTABLE"] as BookCondition[]).map((cond) => {
                const info = CONDITION_INFO[cond];
                const isSelected = condition === cond;

                return (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => setCondition(cond)}
                    className={`p-4 rounded-xl border text-left transition-all relative ${
                      isSelected
                        ? "border-amber-600 bg-amber-500/10 shadow-xs"
                        : "border-[var(--border)] bg-[var(--surface)] hover:border-amber-500/40"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-bold text-sm text-[var(--text-dark)]">
                        {info.title}
                      </span>
                      {isSelected && (
                        <CheckCircle2 className="w-4 h-4 text-amber-600" />
                      )}
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {info.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Condition Notes */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[var(--text-dark)]">
                Condition Notes (Disclose any highlights, names on page, or shelf wear)
              </label>
              <textarea
                rows={3}
                value={conditionNotes}
                onChange={(e) => setConditionNotes(e.target.value)}
                placeholder="e.g. Read once. Clean cover, tight spine, pencil underlining on chapters 2 and 4 only."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
              />
            </div>

            {/* Photos of Actual Book */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-xs font-bold text-[var(--text-dark)]">
                    Photos of Actual Book ({photos.length})
                  </label>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    {condition === "NEW" 
                      ? "Optional for brand new books" 
                      : `Minimum ${siteConfig.sellerLimits.photoRequirementMin} clear photos required for pre-owned copies (Cover, Spine, Pages)`}
                  </p>
                </div>
              </div>

              {/* Photo Thumbnails */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {photos.map((url, idx) => (
                  <div key={idx} className="relative aspect-[3/4] rounded-xl overflow-hidden border border-[var(--border)] group bg-black/5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={url} alt={`Book angle ${idx + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(idx)}
                      className="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/70 text-white hover:bg-rose-600 transition-colors"
                      title="Remove photo"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Photo by URL or Preset */}
              <div className="flex gap-2">
                <input
                  type="url"
                  value={newPhotoUrl}
                  onChange={(e) => setNewPhotoUrl(e.target.value)}
                  placeholder="Paste image URL of your book photo..."
                  className="flex-1 px-3.5 py-2 rounded-xl text-xs border border-[var(--border)] bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <button
                  type="button"
                  onClick={handleAddPhoto}
                  disabled={!newPhotoUrl.trim()}
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-40 text-white font-bold text-xs transition-colors"
                >
                  Add Photo
                </button>
              </div>
            </div>

          </div>

          {/* Section 3: Pricing & Payout Transparency Calculator */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[var(--surface-card)] border border-[var(--border)] space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-sm">
                3
              </div>
              <div>
                <h2 className="text-lg font-bold font-display text-[var(--text-dark)]">
                  Pricing & Payout Calculation
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Transparent fee calculation with no hidden deductions
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[var(--text-dark)]">
                  Your Selling Price (₹) *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-sm text-[var(--text-muted)]">
                    ₹
                  </span>
                  <input
                    type="number"
                    min={10}
                    max={50000}
                    required
                    value={priceRupees || ""}
                    onChange={(e) => setPriceRupees(Number(e.target.value))}
                    className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[var(--text-dark)]">
                  Original Printed MRP (₹)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-sm text-[var(--text-muted)]">
                    ₹
                  </span>
                  <input
                    type="number"
                    min={10}
                    value={mrpRupees || ""}
                    onChange={(e) => setMrpRupees(Number(e.target.value))}
                    className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[var(--text-dark)]">
                  Shipping Charged to Buyer (₹)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-sm text-[var(--text-muted)]">
                    ₹
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={150}
                    value={shippingFeeRupees}
                    onChange={(e) => setShippingFeeRupees(Number(e.target.value))}
                    className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <span className="text-[10px] text-[var(--text-muted)] block">Standard recommendation: ₹49</span>
              </div>
            </div>

            {/* Transparent Financial Calculator Card */}
            <div className="p-5 rounded-2xl bg-[var(--surface-muted)] border border-[var(--border)] space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-dark)] flex items-center gap-1.5">
                <DollarSign className="w-4 h-4 text-emerald-600" />
                <span>Payout Breakdown (Per Sale)</span>
              </h4>

              <div className="divide-y divide-[var(--border)] text-xs">
                <div className="py-2 flex justify-between">
                  <span className="text-[var(--text-secondary)]">Buyer Pays (Price + Shipping)</span>
                  <span className="font-bold text-[var(--text-dark)]">
                    {formatINR((priceRupees + shippingFeeRupees) * 100)}
                  </span>
                </div>
                <div className="py-2 flex justify-between text-rose-600 dark:text-rose-400">
                  <span>ReadShelf Platform Fee ({siteConfig.commission.percentage}% + ₹10)</span>
                  <span>-{formatINR(commissionCalc.totalCommissionPaise)}</span>
                </div>
                <div className="py-2 flex justify-between text-rose-600 dark:text-rose-400">
                  <span>GST on Fee (18%)</span>
                  <span>-{formatINR(commissionCalc.platformGstPaise)}</span>
                </div>
                <div className="py-2.5 flex justify-between text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                  <span>Your Net Take-Home Payout</span>
                  <span className="text-base">{formatINR(commissionCalc.sellerNetPayoutPaise)}</span>
                </div>
              </div>

              <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                * Payout is held in escrow and released directly to your verified bank account 7 days after the buyer receives the book.
              </p>
            </div>

          </div>

          {/* Section 4: Seller Info & Dispatch Location */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[var(--surface-card)] border border-[var(--border)] space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-sm">
                4
              </div>
              <div>
                <h2 className="text-lg font-bold font-display text-[var(--text-dark)]">
                  Seller Dispatch Information
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Used by couriers for parcel pickup and buyer delivery calculation
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 space-y-1">
                <label className="block text-xs font-semibold text-[var(--text-dark)]">
                  Seller Display Name / Store Name *
                </label>
                <input
                  type="text"
                  required
                  value={sellerName}
                  onChange={(e) => setSellerName(e.target.value)}
                  placeholder="e.g. Rahul Sharma (Mumbai Reader)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[var(--text-dark)]">
                  Dispatch City *
                </label>
                <input
                  type="text"
                  required
                  value={shipCity}
                  onChange={(e) => setShipCity(e.target.value)}
                  placeholder="e.g. Pune"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[var(--text-dark)]">
                  Dispatch State *
                </label>
                <select
                  value={shipState}
                  onChange={(e) => setShipState(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                >
                  {INDIAN_STATES.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[var(--text-dark)]">
                  Pickup PIN Code (6-digits) *
                </label>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={shipPin}
                  onChange={(e) => setShipPin(e.target.value)}
                  placeholder="411004"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
                />
              </div>
            </div>

            {/* Mandatory Indian Seller Compliance Checkbox */}
            <div className="pt-2">
              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-gray-300 text-amber-600 focus:ring-amber-500 cursor-pointer"
                />
                <span className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  I confirm that this is an authentic, non-infringing physical copy, accurately described according to the condition selected. I agree to the{" "}
                  <Link href="/terms" className="text-amber-600 underline font-semibold" target="_blank">
                    ReadShelf Seller Agreement
                  </Link>{" "}
                  and understand that misrepresentation will result in full buyer refund and account penalties under Indian Consumer Protection E-Commerce Rules 2020.
                </span>
              </label>
            </div>

          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-end gap-3 pt-4">
            <Link
              href="/books"
              className="px-6 py-3 rounded-xl border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] font-bold text-sm transition-colors"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 disabled:opacity-50 text-white font-bold text-sm shadow-md shadow-amber-500/25 active:scale-95 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{isSubmitting ? "Publishing Listing..." : "Publish Book Listing"}</span>
            </button>
          </div>

        </form>
      )}

    </div>
  );
}

export default function SellPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-sm font-semibold text-[var(--text-muted)]">Loading seller portal...</div>}>
      <SellBookFormContent />
    </Suspense>
  );
}
