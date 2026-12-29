import express from 'express';
import sharp from 'sharp';
import { z } from 'zod';
import { authRouter } from './auth.js';
import { createListingSchema, sellerOnboardingSchema } from '../../src/lib/validations/index.ts';
import { siteConfig } from '../../src/config/site.ts';
import { checkStep, isbnDigits, maxBytes, photoTypes } from '../../src/lib/listing.js';

const text = size => z.string().trim().max(size);
const input = z.object({
  id: z.string().uuid(), title: text(200), author: text(200), publisher: text(200),
  genre: text(100), format: text(60), isbn: text(24), pages: text(5), description: text(2000),
  condition: text(20), notes: text(500), price: text(12), mrp: text(12),
  photos: z.array(z.string().max(4 * maxBytes / 3 + 40)).min(2).max(6),
  profile: z.unknown().optional(),
});
function fail(message, status = 400) {
  throw Object.assign(new Error(message), { publicStatus: status });
}

export async function sanitizePhoto(url) {
  const [prefix, encoded, extra] = url.split(',');
  const mime = prefix.slice(5, -7);
  if (extra !== undefined || !encoded || !photoTypes.includes(mime) || prefix !== 'data:' + mime + ';base64') {
    fail('Select a JPEG, PNG or WebP photo.');
  }
  const buffer = Buffer.from(encoded, 'base64');
  if (buffer.length > maxBytes) fail('Each photo must be at most 3 MB.');
  try {
    const image = sharp(buffer, { limitInputPixels: 24000000, failOn: 'warning' });
    const meta = await image.metadata();
    if ('image/' + meta.format !== mime || meta.pages > 1 || Math.min(meta.width, meta.height) < 64) throw Error();
    const safe = await image.rotate().resize(1280, 1280, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 }).toBuffer();
    return 'data:image/webp;base64,' + safe.toString('base64');
  } catch {
    fail('Photo could not be decoded. Use a still image between 64 pixels per side and 24 megapixels.');
  }
}

const summary = {
  id: true, pricePaise: true, condition: true, conditionNotes: true, mrpPaise: true, status: true,
  book: { select: { title: true, authors: true, slug: true } },
};
const owned = (userId, id) => ({ id, seller: { userId } });

async function publish(tx, userId, data, photos) {
  const existing = await tx.listing.findFirst({ where: owned(userId, data.id), select: summary });
  if (existing) return existing;
  const user = await tx.user.findUnique({ where: { id: userId }, include: { sellerProfile: true } });
  if (!user) fail('Sign in again.', 401);
  let seller = user.sellerProfile;
  if (seller?.verificationStatus === 'REJECTED') fail('This seller profile cannot publish listings.', 403);
  if (!seller?.agreedToSellerAgreementAt) {
    const p = sellerOnboardingSchema.parse(data.profile);
    const details = {
      displayName: p.displayName, shipFromCity: p.city, shipFromState: p.state,
      shipFromPin: p.pinCode, shipFromAddress: p.streetAddress, agreedToSellerAgreementAt: new Date(),
    };
    if (user.phone && user.phone !== p.phone) fail('Use the phone number on your account.');
    await tx.user.update({ where: { id: userId }, data: {
      phone: p.phone, ...(user.role === 'USER' && { role: 'SELLER' }),
    } });
    seller = await tx.sellerProfile.upsert({
      where: { userId }, create: { userId, ...details }, update: details,
    });
  }
  const pricePaise = Math.round(+data.price * 100);
  const limits = siteConfig.sellerLimits;
  if (seller.verificationStatus !== 'VERIFIED') {
    if (pricePaise > limits.newSellerMaxListingValuePaise) fail('Unverified sellers can list up to INR 5,000 per book.');
    const count = await tx.listing.count({ where: { sellerId: seller.id, status: 'ACTIVE' } });
    if (count >= limits.newSellerMaxActiveListings) fail('Your active listing limit is reached.');
  }
  createListingSchema.parse({
    title: data.title, authors: data.author, genre: data.genre, format: data.format,
    condition: data.condition, conditionNotes: data.notes, description: data.description,
    priceRupees: +data.price, mrpRupees: data.mrp ? +data.mrp : undefined,
    shipsFromState: seller.shipFromState, shipsFromPin: seller.shipFromPin, photos,
  });
  const category = await tx.category.findUnique({ where: { slug: data.genre } });
  if (!category) fail('Choose a current catalogue genre.');
  const isbn = isbnDigits(data.isbn);
  const key = isbn.length === 10 ? 'isbn10' : 'isbn13';
  let book = isbn && await tx.book.findUnique({ where: { [key]: isbn } });
  if (book && (book.title.toLowerCase() !== data.title.toLowerCase() ||
      book.authors.toLowerCase() !== data.author.toLowerCase() || book.format !== data.format)) {
    fail('This ISBN belongs to another edition. Look it up again or correct the ISBN.');
  }
  if (!book) {
    book = await tx.book.create({ data: {
      title: data.title, authors: data.author, slug: 'edition-' + data.id,
      [key]: isbn || null, publisher: data.publisher || null, format: data.format,
      categoryId: category.id, pages: +data.pages || null, description: data.description || null,
      language: '', coverImage: isbn ? 'https://covers.openlibrary.org/b/isbn/' + isbn + '-L.jpg' : null,
    } });
  }
  const listing = await tx.listing.create({ data: {
    id: data.id, sellerId: seller.id, bookId: book.id, condition: data.condition,
    conditionNotes: data.notes || null, pricePaise, mrpPaise: data.mrp ? Math.round(+data.mrp * 100) : null,
    shipsFromState: seller.shipFromState, shipsFromPin: seller.shipFromPin,
    photos: JSON.stringify(photos), status: 'ACTIVE',
  }, select: summary });
  const offers = await tx.listing.aggregate({
    where: { bookId: book.id, status: 'ACTIVE', quantity: { gt: 0 } },
    _count: true, _min: { pricePaise: true },
  });
  await tx.book.update({ where: { id: book.id }, data: {
    offerCount: offers._count, minPricePaise: offers._min.pricePaise,
  } });
  return listing;
}

export function sellerRouter(db) {
  const router = authRouter(db);
  router.use('/listings', (req, res, next) => {
    if (!req.userId) return res.status(401).json({ error: 'Sign in to access your listings.' });
    next();
  });
  router.get('/listings', async (req, res) => {
    res.json(await db.listing.findMany({ where: { seller: { userId: req.userId } },
      select: summary, orderBy: { createdAt: 'desc' } }));
  });
  router.get('/listings/:id', async (req, res) => {
    const listing = await db.listing.findFirst({ where: owned(req.userId, req.params.id),
      select: { ...summary, photos: true } });
    if (!listing) fail('Listing not found.', 404);
    res.json({ ...listing, photos: JSON.parse(listing.photos) });
  });

  const pending = new Set();
  router.post('/listings', (req, res, next) => {
    if (pending.has(req.userId) || pending.size >= 4) return res.status(429).json({ error: 'Upload in progress. Please retry shortly.' });
    pending.add(req.userId);
    res.once('close', () => pending.delete(req.userId));
    next();
  }, express.json({ limit: '25mb', inflate: false }), async (req, res) => {
    const data = input.parse(req.body);
    for (let step = 0; step < 4; step++) {
      const issue = checkStep(step, data, data.photos.length, true);
      if (issue) fail(issue);
    }
    const previous = await db.listing.findFirst({ where: owned(req.userId, data.id), select: summary });
    if (previous) return res.json(previous);
    const photos = [];
    for (const file of data.photos) {
      const photo = await sanitizePhoto(file);
      if (photos.includes(photo)) fail('Use different views of your book.');
      photos.push(photo);
    }
    const result = await db.$transaction(tx => publish(tx, req.userId, data, photos),
      { isolationLevel: 'Serializable', timeout: 15000 });
    res.status(201).json(result);
  });
  router.use((err, req, res, _next) => {
    if (err.publicStatus) return res.status(err.publicStatus).json({ error: err.message });
    if (err instanceof z.ZodError) {
      const issue = err.issues[0];
      return res.status(400).json({ error: issue.path.join('.') + ': ' + issue.message });
    }
    if (err.status === 413) return res.status(413).json({ error: 'Upload too large.' });
    if (err.code === 'P2002' || err.code === 'P2034') return res.status(409).json({
      error: req.path === '/signup' ? 'Account unavailable. Try signing in.' : 'Conflicting listing or account details. Check your details and retry.',
    });
    console.error('Seller request failed', err.code || err.name);
    res.status(500).json({ error: 'Could not complete this request. Please try again.' });
  });
  return router;
}
