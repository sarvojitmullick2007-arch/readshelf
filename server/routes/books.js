import { conditions } from '../../src/lib/listing.js';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';

const bookRelations = {
  category: { select: { id: true, name: true, slug: true, icon: true } },
  listings: {
    where: { status: 'ACTIVE', quantity: { gt: 0 } },
    orderBy: [{ pricePaise: 'asc' }, { id: 'asc' }], take: 1,
    select: { id: true, condition: true, conditionNotes: true, pricePaise: true },
  },
};

const booksQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().optional(),
  category: z.string().optional(),
});

export default function bookRoutes(app) {
  app.get('/api/books', async (req, res) => {
    try {
      const parsed = booksQuerySchema.parse(req.query);
      const { page, limit, search, category } = parsed;
      const skip = (page - 1) * limit;

      const where = {};

      if (search) {
        where.OR = [
          { title: { contains: search, mode: 'insensitive' } },
          { authors: { contains: search, mode: 'insensitive' } },
          { isbn13: { contains: search, mode: 'insensitive' } },
        ];
      }

      if (category) {
        where.category = { slug: category };
      }

      const [books, total] = await Promise.all([
        prisma.book.findMany({
          where,
          skip,
          take: limit,
          orderBy: { createdAt: 'desc' },
          include: bookRelations,
        }),
        prisma.book.count({ where }),
      ]);

      const mappedBooks = books.map((book) => mapBookToFrontend(book));

      res.json({
        books: mappedBooks,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  app.get('/api/books/:slug', async (req, res) => {
    try {
      const { slug } = req.params;

      const book = await prisma.book.findUnique({
        where: { slug },
        include: bookRelations,
      });

      if (!book) {
        res.status(404).json({ error: 'Book not found' });
        return;
      }

      res.json(mapBookToFrontend(book));
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
}

function mapBookToFrontend(book) {
  const [offer] = book.listings;
  const referencePriceRupees = book.referencePricePaise ? book.referencePricePaise / 100 : null;
  const originalMrpRupees = book.originalMrpPaise ? book.originalMrpPaise / 100 : null;
  const minPriceRupees = book.minPricePaise ? book.minPricePaise / 100 : null;

  return {
    id: book.id,
    title: book.title,
    author: book.authors,
    genre: book.category?.name || 'General',
    mrp: originalMrpRupees,
    retailPrice: referencePriceRupees,
    price: offer ? offer.pricePaise / 100 : referencePriceRupees || minPriceRupees,
    originalPrice: originalMrpRupees,
    priceVerified: !!book.priceCheckedAt,
    publisher: book.publisher || null,
    edition: book.edition || null,
    listingId: offer?.id,
    condition: offer?.condition === 'NEW' ? 'New' : conditions[offer?.condition]?.[0],
    conditionNote: offer?.conditionNotes,
    format: book.format || 'Paperback',
    pages: book.pages || null,
    isbn: book.isbn13 || null,
    publishedYear: book.publishedYear || null,
    language: book.language || null,
    featured: false,
    coverImage: book.coverImage || null,
    cover: {
      bgColor: 'bg-[#78350f]',
      accent: '#fde68a',
    },
    description: book.description || '',
    categoryId: book.categoryId,
    categoryName: book.category?.name,
    categorySlug: book.category?.slug,
    offerCount: book.offerCount || 0,
    minPricePaise: book.minPricePaise,
    slug: book.slug,
    isbn13: book.isbn13,
    isbn10: book.isbn10,
  };
}
