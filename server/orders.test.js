import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import { authRouter } from './routes/auth.js';
import { ordersRouter } from './routes/orders.js';

function createMockDb() {
  const users = [];
  const addresses = [];
  const listings = [
    {
      id: 'listing-1',
      sellerId: 'seller-1',
      condition: 'VERY_GOOD',
      pricePaise: 35000,
      quantity: 1,
      status: 'ACTIVE',
      book: { id: 'book-1', title: 'Atomic Habits', authors: 'James Clear', coverImage: null },
      seller: { id: 'seller-1' },
    },
    {
      id: 'listing-2',
      sellerId: 'seller-2',
      condition: 'GOOD',
      pricePaise: 55000,
      quantity: 1,
      status: 'ACTIVE',
      book: { id: 'book-2', title: 'Thinking, Fast and Slow', authors: 'Daniel Kahneman', coverImage: null },
      seller: { id: 'seller-2' },
    },
  ];
  const orders = [];
  const payments = [];

  const db = {
    user: {
      create: async ({ data }) => {
        const user = { ...data, id: `user-${users.length + 1}` };
        users.push(user);
        return user;
      },
      findUnique: async ({ where, select }) => {
        const user = users.find((u) => u.id === where.id || u.email === where.email);
        if (!user) return null;
        return select ? { id: user.id, name: user.name, email: user.email, role: user.role || 'USER' } : user;
      },
    },
    address: {
      findMany: async ({ where }) => addresses.filter((a) => a.userId === where.userId),
      create: async ({ data }) => {
        const addr = { ...data, id: `addr-${addresses.length + 1}`, createdAt: new Date() };
        addresses.push(addr);
        return addr;
      },
    },
    listing: {
      findMany: async ({ where }) => listings.filter((l) => where.id.in.includes(l.id)),
      updateMany: async ({ where, data }) => {
        const l = listings.find((x) => x.id === where.id && x.status === where.status && x.quantity >= where.quantity.gte);
        if (!l) return { count: 0 };
        l.quantity -= data.quantity.decrement;
        return { count: 1 };
      },
      update: async ({ where, data }) => {
        const l = listings.find((x) => x.id === where.id);
        if (!l) return null;
        if (data.quantity?.increment) l.quantity += data.quantity.increment;
        if (data.status) l.status = data.status;
        return l;
      },
    },
    order: {
      create: async ({ data }) => {
        const order = {
          id: `order-${orders.length + 1}`,
          ...data,
          createdAt: new Date(),
          subOrders: data.subOrders.create.map((s, idx) => ({
            id: `sub-${orders.length + 1}-${idx + 1}`,
            ...s,
            items: s.items.create.map((it, i) => ({ id: `item-${i + 1}`, ...it })),
          })),
        };
        orders.push(order);
        return order;
      },
      findUnique: async ({ where }) => orders.find((o) => o.id === where.id) || null,
      findMany: async ({ where }) => orders.filter((o) => o.buyerId === where.buyerId),
      update: async ({ where, data }) => {
        const o = orders.find((x) => x.id === where.id);
        Object.assign(o, data);
        return o;
      },
    },
    subOrder: {
      updateMany: async ({ where, data }) => {
        const o = orders.find((x) => x.id === where.orderId);
        if (o) o.subOrders.forEach((s) => Object.assign(s, data));
        return { count: o ? o.subOrders.length : 0 };
      },
    },
    payment: {
      create: async ({ data }) => {
        const p = { id: `pay-${payments.length + 1}`, ...data };
        payments.push(p);
        return p;
      },
    },
    $transaction: async (fn) => fn(db),
  };

  return { db, listings, orders };
}

test('Phase 7 checkout, payment, idempotency, concurrency, and ownership', async (t) => {
  const { db, listings } = createMockDb();
  const app = express();
  app.use('/api', authRouter(db));
  app.use('/api', ordersRouter(db));

  const server = app.listen(0, '127.0.0.1');
  t.after(() => server.close());
  await new Promise((resolve) => server.once('listening', resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}/api`;

  async function signupAndGetCookie(email) {
    const res = await fetch(`${baseUrl}/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
      body: JSON.stringify({ name: 'Test Buyer', email, password: 'Password123', confirmPassword: 'Password123' }),
    });
    assert.equal(res.status, 200);
    return res.headers.get('set-cookie').split(';')[0];
  }

  const cookieA = await signupAndGetCookie('buyerA@example.test');
  const cookieB = await signupAndGetCookie('buyerB@example.test');

  const validAddress = {
    fullName: 'Aarav Mehta',
    phone: '9876543210',
    streetAddress: '12 MG Road, Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pinCode: '560038',
  };

  // 1. Empty cart
  const emptyRes = await fetch(`${baseUrl}/orders/checkout`, {
    method: 'POST',
    headers: { cookie: cookieA, 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
    body: JSON.stringify({ items: [], address: validAddress }),
  });
  assert.equal(emptyRes.status, 400);

  // 2. Invalid address
  const badAddrRes = await fetch(`${baseUrl}/orders/checkout`, {
    method: 'POST',
    headers: { cookie: cookieA, 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
    body: JSON.stringify({
      items: [{ listingId: 'listing-1', quantity: 1 }],
      address: { ...validAddress, pinCode: '123' },
    }),
  });
  assert.equal(badAddrRes.status, 400);

  // 3. Payment failure restores listing availability
  const failCheckout = await fetch(`${baseUrl}/orders/checkout`, {
    method: 'POST',
    headers: { cookie: cookieA, 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
    body: JSON.stringify({ items: [{ listingId: 'listing-1', quantity: 1 }], address: validAddress }),
  });
  assert.equal(failCheckout.status, 201);
  const { order: failOrder } = await failCheckout.json();

  const failPay = await fetch(`${baseUrl}/orders/${failOrder.id}/pay`, {
    method: 'POST',
    headers: { cookie: cookieA, 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
    body: JSON.stringify({ action: 'fail', paymentMethod: 'upi' }),
  });
  assert.equal(failPay.status, 200);
  assert.equal(listings[0].status, 'ACTIVE');
  assert.equal(listings[0].quantity, 1);

  // 4. Valid checkout + idempotency + server-side totals + sandbox payment success
  const idemKey = 'idem-key-12345678';
  const okCheckout1 = await fetch(`${baseUrl}/orders/checkout`, {
    method: 'POST',
    headers: { cookie: cookieA, 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
    body: JSON.stringify({
      items: [{ listingId: 'listing-1', quantity: 1 }],
      address: validAddress,
      idempotencyKey: idemKey,
    }),
  });
  assert.equal(okCheckout1.status, 201);
  const { order: okOrder1 } = await okCheckout1.json();
  // 35000 + 4900 shipping = 39900 paise
  assert.equal(okOrder1.totalAmountPaise, 39900);

  const okCheckout2 = await fetch(`${baseUrl}/orders/checkout`, {
    method: 'POST',
    headers: { cookie: cookieA, 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
    body: JSON.stringify({
      items: [{ listingId: 'listing-1', quantity: 1 }],
      address: validAddress,
      idempotencyKey: idemKey,
    }),
  });
  assert.equal(okCheckout2.status, 200);
  const { order: okOrder2 } = await okCheckout2.json();
  assert.equal(okOrder2.id, okOrder1.id);

  const okPay = await fetch(`${baseUrl}/orders/${okOrder1.id}/pay`, {
    method: 'POST',
    headers: { cookie: cookieA, 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
    body: JSON.stringify({ action: 'succeed', paymentMethod: 'upi' }),
  });
  assert.equal(okPay.status, 200);
  const paidJson = await okPay.json();
  assert.equal(paidJson.order.status, 'PAID');

  // 5. Unavailable book
  const unavailRes = await fetch(`${baseUrl}/orders/checkout`, {
    method: 'POST',
    headers: { cookie: cookieB, 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
    body: JSON.stringify({ items: [{ listingId: 'listing-1', quantity: 1 }], address: validAddress }),
  });
  assert.equal(unavailRes.status, 409);

  // 6. Concurrent purchase of listing-2
  const [c1, c2] = await Promise.all([
    fetch(`${baseUrl}/orders/checkout`, {
      method: 'POST',
      headers: { cookie: cookieA, 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
      body: JSON.stringify({ items: [{ listingId: 'listing-2', quantity: 1 }], address: validAddress }),
    }),
    fetch(`${baseUrl}/orders/checkout`, {
      method: 'POST',
      headers: { cookie: cookieB, 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
      body: JSON.stringify({ items: [{ listingId: 'listing-2', quantity: 1 }], address: validAddress }),
    }),
  ]);
  const statuses = [c1.status, c2.status].sort();
  assert.deepEqual(statuses, [201, 409]);

  // 7. Order ownership enforcement
  const ownerGet = await fetch(`${baseUrl}/orders/${okOrder1.id}`, { headers: { cookie: cookieA } });
  assert.equal(ownerGet.status, 200);
  const otherGet = await fetch(`${baseUrl}/orders/${okOrder1.id}`, { headers: { cookie: cookieB } });
  assert.equal(otherGet.status, 404);
});
