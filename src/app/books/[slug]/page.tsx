import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { 
  ArrowLeft, 
  ChevronRight, 
  ShieldCheck, 
  Sparkles, 
  Tag, 
  BookOpen, 
  Globe, 
  Calendar, 
  FileText, 
  Building2, 
  Share2, 
  PlusCircle, 
  CheckCircle,
  Truck
} from "lucide-react";
import { DEMO_BOOKS, ALL_DEMO_LISTINGS } from "@/data/seedData";
import { formatINR } from "@/lib/formatters";
import { siteConfig } from "@/config/site";
import OfferComparisonTable from "@/components/books/OfferComparisonTable";
import MarketplaceBookCard from "@/components/home/MarketplaceBookCard";

interface BookPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BookPageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = DEMO_BOOKS.find((b) => b.slug === slug);

  if (!book) {
    return {
      title: "Book Not Found",
    };
  }

  const title = `${book.title} by ${book.authors} | Buy Pre-Owned & New Copies`;
  const description = `Buy ${book.title} starting from ${formatINR(book.minPricePaise)} on ReadShelf India. Compare ${book.offerCount} verified seller offers with real photos, condition notes, and escrow protection.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${siteConfig.url}/books/${book.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${siteConfig.url}/books/${book.slug}`,
      type: "website",
      images: [
        {
          url: `${siteConfig.url}/api/og?title=${encodeURIComponent(book.title)}&author=${encodeURIComponent(book.authors)}`,
          width: 1200,
          height: 630,
          alt: book.title,
        },
      ],
    },
  };
}

export default async function BookDetailPage({ params }: BookPageProps) {
  const { slug } = await params;
  const book = DEMO_BOOKS.find((b) => b.slug === slug);

  if (!book) {
    notFound();
  }

  // Get all offers for this book
  const bookOffers = ALL_DEMO_LISTINGS.filter((l) => l.bookId === book.id);

  // Related books in the same category
  const relatedBooks = DEMO_BOOKS.filter((b) => b.categoryId === book.categoryId && b.id !== book.id).slice(0, 4);

  // Highest and lowest offer prices
  const minOfferPricePaise = bookOffers.length > 0 
    ? Math.min(...bookOffers.map((o) => o.pricePaise)) 
    : book.minPricePaise;
  const maxOfferPricePaise = bookOffers.length > 0 
    ? Math.max(...bookOffers.map((o) => o.pricePaise)) 
    : book.minPricePaise;

  // JSON-LD Structured Data for Google rich results (Product + AggregateOffer)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Product", "Book"],
    "name": book.title,
    "author": {
      "@type": "Person",
      "name": book.authors,
    },
    "isbn": book.isbn13 || book.isbn10,
    "bookFormat": `https://schema.org/${book.format === "Hardcover" ? "Hardcover" : "Paperback"}`,
    "numberOfPages": book.pages,
    "inLanguage": book.language,
    "publisher": book.publisher,
    "description": book.description,
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "INR",
      "lowPrice": (minOfferPricePaise / 100).toFixed(2),
      "highPrice": (maxOfferPricePaise / 100).toFixed(2),
      "offerCount": bookOffers.length,
      "offers": bookOffers.map((offer) => ({
        "@type": "Offer",
        "price": (offer.pricePaise / 100).toFixed(2),
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock",
        "itemCondition": `https://schema.org/${
          offer.condition === "NEW" ? "NewCondition" : "UsedCondition"
        }`,
        "seller": {
          "@type": "Person",
          "name": offer.seller.displayName,
        },
      })),
    },
  };

  return (
    <div className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Insert JSON-LD for Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[var(--text-muted)] flex-wrap">
        <Link href="/" className="hover:text-amber-600 transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link href="/books" className="hover:text-amber-600 transition-colors">
          Books
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link href={`/books?category=${book.categorySlug}`} className="hover:text-amber-600 transition-colors">
          {book.categoryName}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold text-[var(--text-dark)] truncate max-w-[200px] sm:max-w-none">
          {book.title}
        </span>
      </nav>

      {/* Primary Book Presentation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Left Column: Book Cover & "Sell Your Copy" Card (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Typographic 3D Cover Display */}
          <div className="relative mx-auto max-w-xs sm:max-w-sm">
            <div className="aspect-[2/3] rounded-2xl p-6 shadow-2xl bg-gradient-to-tr from-amber-700 via-stone-800 to-slate-950 text-white flex flex-col justify-between border border-white/10 relative overflow-hidden group">
              {/* Spine texture highlight */}
              <div className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/40 via-white/10 to-transparent pointer-events-none" />
              
              <div className="space-y-2 relative z-10">
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-white/20 backdrop-blur-md text-amber-300">
                  {book.categoryName}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold font-display leading-tight">
                  {book.title}
                </h1>
                <p className="text-sm font-medium text-amber-200/90">
                  By {book.authors}
                </p>
              </div>

              <div className="space-y-1 text-xs opacity-75 relative z-10">
                <div className="font-mono text-[10px]">ISBN-13: {book.isbn13 || "N/A"}</div>
                <div>{book.publisher || "ReadShelf Edition"} • {book.publishedYear}</div>
              </div>

              {/* Ambient Glow */}
              <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-amber-500/20 rounded-full blur-2xl pointer-events-none" />
            </div>
          </div>

          {/* Sell Your Copy Callout (Phase 0 Bug #19 Fix) */}
          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 text-center space-y-3 shadow-xs">
            <div className="w-10 h-10 mx-auto rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <PlusCircle className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[var(--text-dark)]">
                Have a copy of this book?
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                List it in 60 seconds. Set your condition, price, and reach book lovers across India.
              </p>
            </div>
            <Link
              href={`/sell?isbn=${book.isbn13 || ""}&title=${encodeURIComponent(book.title)}`}
              className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-xl font-bold text-xs bg-amber-600 hover:bg-amber-700 text-white shadow-xs transition-colors"
            >
              <span>Sell Your Copy</span>
            </Link>
          </div>

          {/* Quick Specifications Table */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] p-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Bibliographic Details
            </h3>
            
            <dl className="text-xs divide-y divide-[var(--border)]">
              <div className="py-2 flex justify-between">
                <dt className="text-[var(--text-muted)]">Format</dt>
                <dd className="font-semibold text-[var(--text-dark)]">{book.format}</dd>
              </div>
              <div className="py-2 flex justify-between">
                <dt className="text-[var(--text-muted)]">Language</dt>
                <dd className="font-semibold text-[var(--text-dark)]">{book.language}</dd>
              </div>
              <div className="py-2 flex justify-between">
                <dt className="text-[var(--text-muted)]">Pages</dt>
                <dd className="font-semibold text-[var(--text-dark)]">{book.pages || "N/A"}</dd>
              </div>
              <div className="py-2 flex justify-between">
                <dt className="text-[var(--text-muted)]">Publisher</dt>
                <dd className="font-semibold text-[var(--text-dark)] truncate max-w-[180px]">{book.publisher || "N/A"}</dd>
              </div>
              <div className="py-2 flex justify-between">
                <dt className="text-[var(--text-muted)]">Year</dt>
                <dd className="font-semibold text-[var(--text-dark)]">{book.publishedYear || "N/A"}</dd>
              </div>
              <div className="py-2 flex justify-between">
                <dt className="text-[var(--text-muted)]">ISBN-13</dt>
                <dd className="font-mono text-[var(--text-dark)]">{book.isbn13 || "N/A"}</dd>
              </div>
            </dl>
          </div>

        </div>

        {/* Right Column: Title, Price Highlight, Synopsis & Seller Offers (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Header Info */}
          <div className="space-y-4">
            
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                {book.categoryName}
              </span>
              <span className="text-xs text-[var(--text-muted)]">
                {bookOffers.length} verified {bookOffers.length === 1 ? "offer" : "offers"}
              </span>
            </div>

            <div className="space-y-1">
              <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-[var(--text-dark)] tracking-tight">
                {book.title}
              </h1>
              <p className="text-base sm:text-lg text-[var(--text-secondary)] font-medium">
                Written by <span className="text-[var(--text-dark)] font-semibold">{book.authors}</span>
              </p>
            </div>

            {/* Price Overview Banner */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[var(--surface-card)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider block">
                  Marketplace Pricing
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-3xl font-black font-display text-amber-600 dark:text-amber-400">
                    from {formatINR(minOfferPricePaise)}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    (+ standard courier from ₹49)
                  </span>
                </div>
              </div>

              <a
                href="#seller-offers"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-xs active:scale-95 transition-all"
              >
                <span>Compare {bookOffers.length} Offers Below</span>
              </a>
            </div>

            {/* Buyer Trust Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[var(--surface-muted)] text-xs text-[var(--text-secondary)] border border-[var(--border)]">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
                <span><strong>Escrow Protection:</strong> Payment released only after delivery</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[var(--surface-muted)] text-xs text-[var(--text-secondary)] border border-[var(--border)]">
                <CheckCircle className="w-5 h-5 text-amber-600 shrink-0" aria-hidden="true" />
                <span><strong>7-Day Returns:</strong> If condition does not match description</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[var(--surface-muted)] text-xs text-[var(--text-secondary)] border border-[var(--border)]">
                <Truck className="w-5 h-5 text-blue-600 shrink-0" aria-hidden="true" />
                <span><strong>India-Wide Delivery:</strong> Speed Post & standard couriers</span>
              </div>
            </div>

          </div>

          {/* Book Synopsis / Description */}
          <div className="space-y-3">
            <h2 className="text-base font-bold font-display text-[var(--text-dark)]">
              About the Book
            </h2>
            <div className="text-sm text-[var(--text-secondary)] leading-relaxed space-y-3 bg-[var(--surface-card)] p-5 rounded-2xl border border-[var(--border)]">
              <p>{book.description}</p>
              <p className="text-xs text-[var(--text-muted)]">
                Note for buyers: Used copies may show gentle handling wear as detailed in each individual seller's condition notes below. Photos reflect actual copies on sale.
              </p>
            </div>
          </div>

          {/* Compare All Seller Offers Section (Core AbeBooks/Marketplace feature) */}
          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold font-display text-[var(--text-dark)]">
                  Compare Seller Offers ({bookOffers.length})
                </h2>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  Select your preferred condition, price, and seller location
                </p>
              </div>
            </div>

            <OfferComparisonTable book={book} offers={bookOffers} />
          </div>

        </div>

      </div>

      {/* Related Books in Same Category */}
      {relatedBooks.length > 0 && (
        <section className="pt-12 border-t border-[var(--border)] space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold font-display text-[var(--text-dark)]">
                More in {book.categoryName}
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Other popular pre-loved and new titles our community is reading
              </p>
            </div>
            <Link
              href={`/books?category=${book.categorySlug}`}
              className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline"
            >
              View All {book.categoryName} Books →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedBooks.map((relBook) => (
              <MarketplaceBookCard key={relBook.id} book={relBook} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
