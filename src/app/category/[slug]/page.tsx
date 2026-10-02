import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, ArrowLeft, BookOpen, Sparkles } from "lucide-react";
import { DEMO_CATEGORIES, DEMO_BOOKS } from "@/data/seedData";
import { siteConfig } from "@/config/site";
import MarketplaceBookCard from "@/components/home/MarketplaceBookCard";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = DEMO_CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    return {
      title: "Category Not Found",
    };
  }

  const title = `${category.name} Books | Buy Used & New Copies in India`;
  const description = `Explore second-hand and new ${category.name} books on ReadShelf. ${category.description}. Verified Indian sellers, escrow payment protection, and safe shipping.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${siteConfig.url}/category/${category.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${siteConfig.url}/category/${category.slug}`,
      type: "website",
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = DEMO_CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryBooks = DEMO_BOOKS.filter((b) => b.categorySlug === category.slug);

  return (
    <div className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[var(--text-muted)] flex-wrap">
        <Link href="/" className="hover:text-amber-600 transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link href="/books" className="hover:text-amber-600 transition-colors">
          Categories
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold text-[var(--text-dark)]">
          {category.name}
        </span>
      </nav>

      {/* Category Banner Header */}
      <div className="p-8 sm:p-10 rounded-3xl bg-[var(--surface-card)] border border-[var(--border)] relative overflow-hidden space-y-3">
        <div className="flex items-center gap-3">
          <span className="text-4xl sm:text-5xl" role="img" aria-label={category.name}>
            {category.icon}
          </span>
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CATEGORY SHOWCASE</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold font-display text-[var(--text-dark)]">
              {category.name} Books
            </h1>
          </div>
        </div>

        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
          {category.description}
        </p>

        <div className="pt-2 flex items-center gap-4 text-xs text-[var(--text-muted)]">
          <span>{categoryBooks.length} titles available</span>
          <span>•</span>
          <span>Verified pre-owned & new offers</span>
        </div>
      </div>

      {/* Books Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold font-display text-[var(--text-dark)]">
            Available in {category.name}
          </h2>
          <Link
            href="/books"
            className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline"
          >
            Browse All Categories →
          </Link>
        </div>

        {categoryBooks.length === 0 ? (
          <div className="py-16 text-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] space-y-3">
            <BookOpen className="w-8 h-8 text-[var(--text-muted)] mx-auto opacity-50" />
            <p className="text-sm font-semibold text-[var(--text-dark)]">No books currently listed in this category.</p>
            <Link
              href="/sell"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 text-white font-bold text-xs"
            >
              Be the first to list a {category.name} book
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categoryBooks.map((book) => (
              <MarketplaceBookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </div>

      {/* Other Categories Strip */}
      <div className="pt-8 border-t border-[var(--border)] space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">
          Explore Other Genres
        </h3>
        <div className="flex flex-wrap gap-2.5">
          {DEMO_CATEGORIES.filter((c) => c.slug !== category.slug).map((otherCat) => (
            <Link
              key={otherCat.id}
              href={`/category/${otherCat.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-semibold text-[var(--text-secondary)] hover:text-amber-600 hover:border-amber-500 transition-colors shadow-2xs"
            >
              <span>{otherCat.icon}</span>
              <span>{otherCat.name}</span>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}
