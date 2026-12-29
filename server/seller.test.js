import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import { sellerRouter } from './routes/listings.js';

function createSellerMockDb() {
  const users = [];
  const sellers = [
    { id: 'seller-1', userId: 'user-1', displayName: 'Seller One', verificationStatus: 'VERIFIED' },
    { id: 'seller-2', userId: 'user-2', displayName: 'Seller Two', verificationStatus: 'VERIFIED' },
  ];
  const listings = [
    {
      id: 'listing-1',
      sellerId: 'seller-1',
      pricePaise: 35000,
      condition: 'VERY_GOOD',
      conditionNotes: 'Clean copy',
      status: 'ACTIVE',
      book: { title: 'Atomic Habits', authors: 'James Clear', coverImage: null, slug: 'atomic-habits' },
      _count: { orderItems: 0 },
    },
  ];
  const subOrders = [
    {
      id: 'sub-1',
      subOrderNumber: 'RS-100-S1',
      sellerId: 'seller-1',
      status: 'PAID',
      payoutAmountPaise: 31500,
      items: [{ id: 'item-1', title: 'Atomic Habits', pricePaise: 35000 }],
      order: { id: 'ord-1', orderNumber: 'RS-100', status: 'PAID', buyerName: 'Buyer', shippingAddress: '{}' },
    },
    {
      id: 'sub-2',
      subOrderNumber: 'RS-101-S1',
      sellerId: 'seller-1',
      status: 'PENDING',
      payoutAmountPaise: 31500,
      items: [{ id: 'item-2', title: 'Deep Work', pricePaise: 35000 }],
      order: { id: 'ord-2', orderNumber: 'RS-101', status: 'FAILED', buyerName: 'Buyer', shippingAddress: '{}' },
    },
  ];

  return {
    user: {
      create: async ({ data }) => {
        const u = { ...data, id: `user-${users.length + 1}` };
        users.push(u);
        return u;
      },
      findUnique: async ({ where }) => users.find((u) => u.id === where.id || u.email === where.email) || null,
    },
    sellerProfile: {
      findUnique: async ({ where }) => sellers.find((s) => s.userId === where.userId) || null,
    },
    listing: {
      findMany: async ({ where }) => listings.filter((l) => l.sellerId === where.sellerId),
      findFirst: async ({ where }) => {
        const seller = sellers.find((s) => s.userId === where.seller?.userId);
        if (!seller) return null;
        return listings.find((l) => l.id === where.id && l.sellerId === seller.id) || null;
      },
      update: async ({ where, data }) => {
        const l = listings.find((x) => x.id === where.id);
        Object.assign(l, data);
        return l;
      },
    },
    subOrder: {
      findMany: async ({ where }) => subOrders.filter((s) => s.sellerId === where.sellerId),
      findFirst: async ({ where }) => {
        const seller = sellers.find((s) => s.userId === where.seller?.userId);
        if (!seller) return null;
        return subOrders.find((s) => s.id === where.id && s.sellerId === seller.id) || null;
      },
      update: async ({ where, data }) => {
        const s = subOrders.find((x) => x.id === where.id);
        Object.assign(s, data);
        return s;
      },
    },
  };
}

test('Phase 8 seller dashboard, listing edit/pause, ownership, and order status transitions', async (t) => {
  const db = createSellerMockDb();
  const app = express().use('/api/seller', sellerRouter(db));
  const server = app.listen(0, '127.0.0.1');
  t.after(() => server.close());
  await new Promise((resolve) => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}/api/seller`;

  async function signup(email) {
    const res = await fetch(`${base}/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
      body: JSON.stringify({ name: 'Seller', email, password: 'Password123', confirmPassword: 'Password123' }),
    });
    assert.equal(res.status, 200);
    return res.headers.get('set-cookie').split(';')[0];
  }

  // Unauthenticated access
  assert.equal((await fetch(`${base}/dashboard`)).status, 401);

  const cookie1 = await signup('seller1@example.test');
  const cookie2 = await signup('seller2@example.test');

  // Dashboard access
  const dashRes = await fetch(`${base}/dashboard`, { headers: { cookie: cookie1 } });
  assert.equal(dashRes.status, 200);
  const dash = await dashRes.json();
  assert.equal(dash.stats.activeListings, 1);
  assert.equal(dash.stats.earningsPaise, 31500);

  // Listing edit & pause
  const editRes = await fetch(`${base}/listings/listing-1`, {
    method: 'PATCH',
    headers: { cookie: cookie1, 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
    body: JSON.stringify({ priceRupees: 399, status: 'PAUSED' }),
  });
  assert.equal(editRes.status, 200);
  const edited = await editRes.json();
  assert.equal(edited.listing.pricePaise, 39900);
  assert.equal(edited.listing.status, 'PAUSED');

  // Ownership enforcement
  const otherEdit = await fetch(`${base}/listings/listing-1`, {
    method: 'PATCH',
    headers: { cookie: cookie2, 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
    body: JSON.stringify({ status: 'ACTIVE' }),
  });
  assert.equal(otherEdit.status, 404);

  // Invalid status transition (PAID -> DELIVERED directly)
  const invalidTrans = await fetch(`${base}/orders/sub-1/status`, {
    method: 'PATCH',
    headers: { cookie: cookie1, 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
    body: JSON.stringify({ status: 'DELIVERED' }),
  });
  assert.equal(invalidTrans.status, 409);

  // Valid status transitions (PAID -> ACCEPTED -> SHIPPED -> DELIVERED)
  const acceptRes = await fetch(`${base}/orders/sub-1/status`, {
    method: 'PATCH',
    headers: { cookie: cookie1, 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
    body: JSON.stringify({ status: 'ACCEPTED' }),
  });
  assert.equal(acceptRes.status, 200);

  const shipRes = await fetch(`${base}/orders/sub-1/status`, {
    method: 'PATCH',
    headers: { cookie: cookie1, 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
    body: JSON.stringify({ status: 'SHIPPED', courierName: 'BlueDart', trackingNumber: 'BD12345' }),
  });
  assert.equal(shipRes.status, 200);

  // Failed-payment order cannot be fulfilled
  const failedOrderRes = await fetch(`${base}/orders/sub-2/status`, {
    method: 'PATCH',
    headers: { cookie: cookie1, 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
    body: JSON.stringify({ status: 'ACCEPTED' }),
  });
  assert.equal(failedOrderRes.status, 409);
});
