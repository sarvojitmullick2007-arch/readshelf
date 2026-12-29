import { prisma } from '../lib/prisma.js';

export default function categoryRoutes(app) {
  app.get('/api/categories', async (_req, res) => {
    try {
      const categories = await prisma.category.findMany({
        orderBy: { name: 'asc' },
        include: {
          _count: { select: { books: true } },
        },
      });

      const mapped = categories.map((cat) => ({
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        icon: cat.icon || '📚',
        description: cat.description || null,
        bookCount: cat._count.books,
      }));

      res.json(mapped);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
}
