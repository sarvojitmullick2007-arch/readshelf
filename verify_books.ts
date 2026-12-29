import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
async function main() {
  const count = await prisma.book.count();
  console.log("Total books in DB:", count);
  const cats = await prisma.category.findMany({ include: { _count: { select: { books: true } } } });
  for (const c of cats) {
    console.log("  Category:", c.name, "-", c._count.books, "books");
  }
}
main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());