import { PrismaClient } from "@prisma/client";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const prisma = new PrismaClient();

async function loadBatches() {
  const batches = [];
  for (let i = 1; i <= 10; i++) {
    const num = String(i).padStart(2, "0");
    const path = join(__dirname, "data", "batch-" + num + ".json");
    try {
      const data = JSON.parse(readFileSync(path, "utf-8"));
      if (Array.isArray(data) && data.length > 0) batches.push(...data);
    } catch { /* skip missing batches */ }
  }
  return batches;
}

async function main() {
  const books = await loadBatches();
  if (books.length === 0) { console.log("No batches found"); return; }
  console.log("Loaded", books.length, "books");

  const categoryMap = new Map();
  const uniqueCategories = [...new Set(books.map(b => b.categoryName))];
  for (const catName of uniqueCategories) {
    const cat = await prisma.category.upsert({
      where: { name: catName },
      update: {},
      create: { name: catName, slug: catName.toLowerCase().replace(/[^a-z0-9]+/g, "-"), icon: "book" },
    });
    categoryMap.set(catName, cat.id);
  }

  let imported = 0;
  for (const book of books) {
    try {
      await prisma.book.upsert({
        where: { slug: book.slug },
        update: {},
        create: {
          title: book.title, slug: book.slug, authors: book.authors,
          isbn13: book.isbn13 || null, isbn10: book.isbn10 || null,
          description: book.description, publisher: book.publisher,
          language: book.language || "English", pages: book.pages,
          publishedYear: book.publishedYear, format: book.format,
          categoryId: categoryMap.get(book.categoryName),
          coverImage: book.coverImage, edition: book.edition || null,
          referencePricePaise: book.referencePricePaise || null,
          originalMrpPaise: book.originalMrpPaise || null,
          priceSource: book.priceSource || null,
          priceCheckedAt: book.priceCheckedAt ? new Date(book.priceCheckedAt) : null,
        },
      });
      imported++;
      console.log("Imported:", book.title);
    } catch (e) { console.error("Failed:", book.title, e.message); }
  }

  for (const catName of uniqueCategories) {
    const count = await prisma.book.count({ where: { categoryId: categoryMap.get(catName) } });
    await prisma.category.update({ where: { id: categoryMap.get(catName) }, data: { bookCount: count } });
  }
  console.log("Total imported:", imported, "books");
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
