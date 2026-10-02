import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DEMO_CATEGORIES, DEMO_BOOKS } from "@/data/seedData";

export default function CategoryGrid() {
  // Compute real canonical book counts per category
  const getBookCount = (catId: string) => {
    return DEMO_BOOKS.filter((b) => b.categoryId === catId).length;
  };

  return (
    <section id="categories" className="py-12 sm:py-16 bg-[var(--surface-muted)] border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              DISCOVER BY GENRE
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[var(--text-dark)] mt-1">
              Browse by Category
            </h2>
          </div>
          <Link
            href="/books"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-600 dark:text-amber-400 hover:underline"
          >
            <span>View All Genres & Books</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Semantic Grid of Real Links (Phase 0 Bug #14 Fix) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {DEMO_CATEGORIES.map((cat) => {
            const count = getBookCount(cat.id);
            return (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="group p-5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-amber-500 hover:shadow-md transition-all duration-200 flex flex-col justify-between text-left focus:outline-none"
              >
                <div>
                  <span className="text-3xl sm:text-4xl block mb-3 group-hover:scale-110 transition-transform origin-left" aria-hidden="true">
                    {cat.icon}
                  </span>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[var(--text-dark)] group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                    {cat.name}
                  </h3>
                </div>
                {/* High contrast text (Phase 0 Bug #3 Fix) */}
                <p className="text-xs text-[var(--text-muted)] font-semibold mt-2">
                  {count} {count === 1 ? "Title" : "Titles"} Available
                </p>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}
