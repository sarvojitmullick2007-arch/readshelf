import express from 'express';
import { randomBytes } from 'node:crypto';
import { z } from 'zod';
import { getSessionUserId } from './auth.js';

export const FREE_SHIPPING_THRESHOLD_PAISE = 49900;
export const STANDARD_SHIPPING_FEE_PAISE = 4900;

export const addressSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required').max(100),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  streetAddress: z.string().trim().min(5, 'Street address is required').max(250),
  landmark: z.string().trim().max(120).optional().default(''),
  city: z.string().trim().min(2, 'City is required').max(80),
  state: z.string().trim().min(2, 'State is required').max(80),
  pinCode: z.string().trim().regex(/^\d{6}$/, 'Enter a valid 6-digit PIN code'),
  isDefault: z.boolean().optional().default(false),
});

const checkoutSchema = z.object({
  items: z.array(z.object({
    listingId: z.string().min(1),
    quantity: z.number().int().min(1).max(1, 'Only 1 copy per unique pre-owned listing is allowed'),
  })).min(1, 'Your cart is empty'),
  address: addressSchema,
  saveAddress: z.boolean().optional().default(false),
  idempotencyKey: z.string().trim().min(8).max(100).optional(),
});

const paymentActionSchema = z.object({
  action: z.enum(['succeed', 'fail', 'cancel']),
  paymentMethod: z.enum(['upi', 'card', 'netbanking', 'cod']).optional().default('upi'),
});

function requireAuth(req, res, next) {
  const userId = getSessionUserId(req);
  if (!userId) {
    return res.status(401).json({ error: 'Please sign in to continue.' });
  }
  req.userId = userId;
  next();
}

export function ordersRouter(db) {
  const router = express.Router();
  const idempotencyCache = new Map();

  router.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    if (req.method !== 'GET' && (req.get('X-ReadShelf') !== '1' || !req.is('application/json'))) {
      return res.status(403).json({ error: 'Invalid request origin.' });
    }
    next();
  });

  // Get saved addresses for authenticated user
  router.get('/addresses', requireAuth, async (req, res) => {
    try {
      const addresses = await db.address.findMany({
        where: { userId: req.userId },
        orderBy: [{ isDefault: 'desc' }, { createdAt: 'desc' }],
      });
      res.json({ addresses });
    } catch {
      res.status(500).json({ error: 'Failed to load saved addresses.' });
    }
  });

  // Save a new address for authenticated user
  router.post('/addresses', requireAuth, express.json({ limit: '8kb' }), async (req, res) => {
    const parsed = addressSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0].message });
    }
    try {
      const address = await db.address.create({
        data: { ...parsed.data, userId: req.userId },
      });
      res.status(201).json({ address });
    } catch {
      res.status(500).json({ error: 'Failed to save address.' });
    }
  });

  // Create order with server-side totals, availability check, and idempotency
  router.post('/orders/checkout', requireAuth, express.json({ limit: '16kb' }), async (req, res) => {
    const parsed = checkoutSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0].message });
    }

    const { items, address, saveAddress, idempotencyKey } = parsed.data;
    const cacheKey = idempotencyKey ? `${req.userId}:${idempotencyKey}` : null;

    if (cacheKey && idempotencyCache.has(cacheKey)) {
      const cached = idempotencyCache.get(cacheKey);
      return res.status(200).json(cached);
    }

    try {
      const result = await db.$transaction(async (tx) => {
        const user = await tx.user.findUnique({
          where: { id: req.userId },
          select: { id: true, name: true, email: true },
        });
        if (!user) {
          throw Object.assign(new Error('Account not found.'), { status: 401 });
        }

        if (saveAddress) {
          await tx.address.create({
            data: { ...address, userId: req.userId },
          });
        }

        // Fetch and lock/verify each listing
        const listingIds = items.map((i) => i.listingId);
        const listings = await tx.listing.findMany({
          where: { id: { in: listingIds } },
          include: {
            book: { select: { id: true, title: true, authors: true, coverImage: true } },
            seller: { select: { id: true } },
          },
        });

        const listingMap = new Map(listings.map((l) => [l.id, l]));
        let subtotalPaise = 0;
        const groupedBySeller = new Map();

        for (const item of items) {
          const listing = listingMap.get(item.listingId);
          if (!listing || listing.status !== 'ACTIVE' || listing.quantity < 1) {
            throw Object.assign(
              new Error(`"${listing?.book?.title || 'Selected book'}" is no longer available.`),
              { status: 409 }
            );
          }

          // Atomic conditional decrement to prevent concurrent double-selling
          const updated = await tx.listing.updateMany({
            where: { id: listing.id, status: 'ACTIVE', quantity: { gte: 1 } },
            data: { quantity: { decrement: 1 } },
          });

          if (updated.count === 0) {
            throw Object.assign(
              new Error(`"${listing.book.title}" was just purchased by another buyer.`),
              { status: 409 }
            );
          }

          if (listing.quantity - 1 <= 0) {
            await tx.listing.update({
              where: { id: listing.id },
              data: { status: 'SOLD_OUT' },
            });
          }

          subtotalPaise += listing.pricePaise;
          const sellerId = listing.sellerId;
          if (!groupedBySeller.has(sellerId)) {
            groupedBySeller.set(sellerId, []);
          }
          groupedBySeller.get(sellerId).push(listing);
        }

        const shippingTotalPaise = subtotalPaise >= FREE_SHIPPING_THRESHOLD_PAISE ? 0 : STANDARD_SHIPPING_FEE_PAISE;
        const totalAmountPaise = subtotalPaise + shippingTotalPaise;
        const orderNumber = `RS-${Date.now().toString(36).toUpperCase()}-${randomBytes(2).toString('hex').toUpperCase()}`;

        const order = await tx.order.create({
          data: {
            orderNumber,
            buyerId: req.userId,
            buyerName: address.fullName,
            buyerEmail: user.email,
            buyerPhone: address.phone,
            shippingAddress: JSON.stringify(address),
            subtotalPaise,
            shippingTotalPaise,
            totalAmountPaise,
            discountPaise: 0,
            status: 'PENDING',
            subOrders: {
              create: Array.from(groupedBySeller.entries()).map(([sellerId, sellerListings], idx) => {
                const sellerSubtotal = sellerListings.reduce((sum, l) => sum + l.pricePaise, 0);
                const commissionPaise = Math.round(sellerSubtotal * 0.1);
                return {
                  subOrderNumber: `${orderNumber}-S${idx + 1}`,
                  sellerId,
                  status: 'PENDING',
                  payoutStatus: 'HELD',
                  commissionPaise,
                  payoutAmountPaise: sellerSubtotal - commissionPaise,
                  items: {
                    create: sellerListings.map((l) => ({
                      listingId: l.id,
                      title: l.book.title,
                      author: l.book.authors,
                      condition: l.condition,
                      pricePaise: l.pricePaise,
                      quantity: 1,
                      coverImage: l.book.coverImage || null,
                    })),
                  },
                };
              }),
            },
          },
          include: {
            subOrders: { include: { items: true } },
          },
        });

        return { order };
      });

      if (cacheKey) {
        idempotencyCache.set(cacheKey, result);
      }
      res.status(201).json(result);
    } catch (err) {
      const status = err.status || 500;
      res.status(status).json({ error: err.message || 'Unable to process checkout.' });
    }
  });

  // Development-only sandbox payment verification
  router.post('/orders/:id/pay', requireAuth, express.json({ limit: '4kb' }), async (req, res) => {
    if (process.env.NODE_ENV === 'production' && process.env.ENABLE_SANDBOX_PAYMENTS !== 'true') {
      return res.status(503).json({ error: 'Live payment provider is not configured.' });
    }
    const parsed = paymentActionSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0].message });
    }

    const { action, paymentMethod } = parsed.data;

    try {
      const result = await db.$transaction(async (tx) => {
        const order = await tx.order.findUnique({
          where: { id: req.params.id },
          include: { subOrders: { include: { items: true } } },
        });

        if (!order || order.buyerId !== req.userId) {
          throw Object.assign(new Error('Order not found.'), { status: 404 });
        }

        if (order.status !== 'PENDING') {
          throw Object.assign(new Error(`Order is already ${order.status.toLowerCase()}.`), { status: 409 });
        }

        if (action === 'succeed') {
          const devPaymentId = `dev_pay_${randomBytes(6).toString('hex')}`;
          const devOrderId = `dev_ord_${randomBytes(6).toString('hex')}`;

          await tx.payment.create({
            data: {
              orderId: order.id,
              razorpayPaymentId: devPaymentId,
              razorpayOrderId: devOrderId,
              amountPaise: order.totalAmountPaise,
              status: 'CAPTURED',
              method: paymentMethod,
            },
          });

          const updatedOrder = await tx.order.update({
            where: { id: order.id },
            data: {
              status: 'PAID',
              razorpayOrderId: devOrderId,
              razorpayPaymentId: devPaymentId,
            },
            include: { subOrders: { include: { items: true } } },
          });

          await tx.subOrder.updateMany({
            where: { orderId: order.id },
            data: { status: 'PAID' },
          });

          return { order: updatedOrder, sandboxMode: true };
        }

        // Handle failure or cancellation: restore listing availability
        const nextStatus = action === 'cancel' ? 'CANCELLED' : 'FAILED';
        const updatedOrder = await tx.order.update({
          where: { id: order.id },
          data: { status: nextStatus },
          include: { subOrders: { include: { items: true } } },
        });

        await tx.subOrder.updateMany({
          where: { orderId: order.id },
          data: { status: 'CANCELLED' },
        });

        for (const sub of order.subOrders) {
          for (const item of sub.items) {
            await tx.listing.update({
              where: { id: item.listingId },
              data: { quantity: { increment: 1 }, status: 'ACTIVE' },
            });
          }
        }

        return { order: updatedOrder, sandboxMode: true };
      });

      res.json(result);
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message || 'Payment verification failed.' });
    }
  });

  // List buyer's orders
  router.get('/orders', requireAuth, async (req, res) => {
    try {
      const orders = await db.order.findMany({
        where: { buyerId: req.userId },
        orderBy: { createdAt: 'desc' },
        include: {
          subOrders: { include: { items: true } },
        },
      });
      res.json({ orders });
    } catch {
      res.status(500).json({ error: 'Failed to load orders.' });
    }
  });

  // Get single order (owner-only)
  router.get('/orders/:id', requireAuth, async (req, res) => {
    try {
      const order = await db.order.findUnique({
        where: { id: req.params.id },
        include: {
          subOrders: { include: { items: true } },
        },
      });

      if (!order || order.buyerId !== req.userId) {
        return res.status(404).json({ error: 'Order not found.' });
      }

      res.json({ order });
    } catch {
      res.status(500).json({ error: 'Failed to load order details.' });
    }
  });

  return router;
}
