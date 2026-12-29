import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // 1. Count all Book records
  const bookCount = await prisma.book.count();
  console.log("1. Total Book records:", bookCount);

  // 2. Check unique books (count distinct slugs)
  const uniqueSlugs = await prisma.book.findMany({ select: { slug: true } });
  const slugSet = new Set(uniqueSlugs.map(b => b.slug));
  console.log("2. Unique slugs:", slugSet.size);

  // 3. Duplicate slugs
  const slugCounts: Record<string, number> = {};
  uniqueSlugs.forEach(b => { slugCounts[b.slug] = (slugCounts[b.slug] || 0) + 1; });
  const dupSlugs = Object.entries(slugCounts).filter(([, c]) => c > 1);
  console.log("3. Duplicate slugs:", dupSlugs.length > 0 ? dupSlugs : "None");

  // Duplicate ISBN-13
  const books = await prisma.book.findMany({ select: { isbn13: true } });
  const isbnCounts: Record<string, number> = {};
  books.forEach(b => { if (b.isbn13) isbnCounts[b.isbn13] = (isbnCounts[b.isbn13] || 0) + 1; });
  const dupIsbns = Object.entries(isbnCounts).filter(([, c]) => c > 1);
  console.log("   Duplicate ISBN-13s:", dupIsbns.length > 0 ? dupIsbns : "None");

const allBooks = await prisma.book.findMany({ select: { id: true, categoryId: true, isbn13: true, originalMrpPaise: true, referencePricePaise: true, priceSource: true, coverImage: true } });
  const booksNoCategory = allBooks.filter(b => b.categoryId === null).length;
  const booksWithCategory = allBooks.filter(b => b.categoryId !== null).length;
  console.log("5. Books with valid Category:", booksWithCategory, "| Without category:", booksNoCategory);

  // 6. Null field counts
  const nullIsbn = allBooks.filter(b => b.isbn13 === null).length;
  const nullMrp = allBooks.filter(b => b.originalMrpPaise === null).length;
  const nullRef = allBooks.filter(b => b.referencePricePaise === null).length;
  const nullSource = allBooks.filter(b => b.priceSource === null).length;
  const nullCover = allBooks.filter(b => b.coverImage === null).length;
  console.log("6. Null counts:");
  console.log("   ISBN-13 null:", nullIsbn);
  console.log("   originalMrpPaise null:", nullMrp);
  console.log("   referencePricePaise null:", nullRef);
  console.log("   priceSource null:", nullSource);
  console.log("   coverImage null:", nullCover);

  // 7. Check no User, SellerProfile, Listing records
  let userCount = 0, sellerCount = 0, listingCount = 0;
  try { userCount = await prisma.user.count(); } catch {}
  try { sellerCount = await prisma.sellerProfile.count(); } catch {}
  try { listingCount = await prisma.listing.count(); } catch {}
  console.log("7. Users:", userCount, "| SellerProfiles:", sellerCount, "| Listings:", listingCount);

  // Category breakdown
  const cats = await prisma.category.findMany({ include: { _count: { select: { books: true } } } });
  console.log("\nCategory breakdown:");
  for (const c of cats) {
    console.log("   " + c.name + ": " + c._count.books + " books");
  }
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());