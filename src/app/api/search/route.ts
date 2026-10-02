import { NextResponse } from "next/server";
import { DEMO_BOOKS, ALL_DEMO_LISTINGS } from "@/data/seedData";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.toLowerCase().trim() || "";
  const category = searchParams.get("category");

  let results = [...DEMO_BOOKS];

  if (category) {
    results = results.filter((b) => b.categorySlug === category || b.categoryId === category);
  }

  if (q) {
    results = results.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.authors.toLowerCase().includes(q) ||
        (b.isbn13 && b.isbn13.includes(q)) ||
        (b.description && b.description.toLowerCase().includes(q))
    );
  }

  return NextResponse.json({
    query: q,
    count: results.length,
    books: results,
  });
}
