import express from 'express';
import cors from 'cors';
import healthRoutes from './routes/health.js';
import bookRoutes from './routes/books.js';
import categoryRoutes from './routes/categories.js';

import { sellerRouter } from './routes/listings.js';
import { authRouter } from './routes/auth.js';
import { ordersRouter } from './routes/orders.js';
import { prisma } from './lib/prisma.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true,
}));
app.use('/api/seller', sellerRouter(prisma));
app.use('/api', authRouter(prisma));
app.use('/api', ordersRouter(prisma));
app.use(express.json());

healthRoutes(app);
bookRoutes(app);
categoryRoutes(app);

app.listen(PORT, () => {
  console.log(`ReadShelf API server running on http://localhost:${PORT}`);
});

export default app;
