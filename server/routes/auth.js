import express from 'express';
import { randomBytes } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { loginSchema, signupSchema } from '../../src/lib/validations/index.ts';

const ttl = 12 * 60 * 60 * 1000;
const cookie = { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/api' };
const token = req => req.headers.cookie?.match(/(?:^|;\s*)rs_session=([a-f0-9]{64})(?:;|$)/)?.[1];
const sessions = new Map();

export function getSessionUserId(req) {
  const session = sessions.get(token(req));
  return session?.until > Date.now() ? session.id : null;
}

export function authRouter(db) {
  const router = express.Router();
  const attempts = new Map();
  setInterval(() => {
    for (const map of [sessions, attempts]) {
      for (const [key, value] of map) if (value.until <= Date.now()) map.delete(key);
    }
  }, 60000).unref();

  router.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    if (req.method !== 'GET' && (req.get('X-ReadShelf') !== '1' || !req.is('application/json'))) {
      return res.status(403).json({ error: 'Use the ReadShelf form.' });
    }
    const session = sessions.get(token(req));
    if (session?.until > Date.now()) req.userId = session.id;
    next();
  });

  async function identity(id) {
    if (!id) return null;
    const user = await db.user.findUnique({ where: { id }, select: {
      id: true, name: true, email: true, role: true,
      sellerProfile: { select: { verificationStatus: true, agreedToSellerAgreementAt: true } },
    } });
    if (!user) return null;
    const { sellerProfile, ...account } = user;
    return { ...account, sellerReady: !!sellerProfile?.agreedToSellerAgreementAt,
      verifiedSeller: sellerProfile?.verificationStatus === 'VERIFIED' };
  }

  router.get('/session', async (req, res) => res.json(await identity(req.userId)));
  router.post('/logout', (req, res) => {
    sessions.delete(token(req));
    res.clearCookie('rs_session', cookie).json({ ok: true });
  });
  router.post(['/login', '/signup'], express.json({ limit: '8kb' }), async (req, res) => {
    const bucket = attempts.get(req.ip) || { count: 0, until: Date.now() + 60000 };
    attempts.set(req.ip, bucket);
    if (++bucket.count > 15) return res.status(429).json({ error: 'Too many attempts. Try again in a minute.' });
    const signup = req.path === '/signup';
    const parsed = (signup ? signupSchema : loginSchema).safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message });
    const { password, name } = parsed.data;
    if (Buffer.byteLength(password) > 72 || (signup && name.trim().length < 2)) {
      return res.status(400).json({ error: 'Check your name and password length (maximum 72 bytes).' });
    }
    const email = parsed.data.email.toLowerCase();
    let user;
    if (signup) {
      const passwordHash = await bcrypt.hash(password, 12);
      user = await db.user.create({ data: { name: name.trim(), email, passwordHash } });
    } else {
      user = await db.user.findUnique({ where: { email } });
      if (!user?.passwordHash || !await bcrypt.compare(password, user.passwordHash)) {
        return res.status(401).json({ error: 'Email or password is incorrect.' });
      }
    }
    const account = await identity(user.id);
    sessions.delete(token(req));
    const key = randomBytes(32).toString('hex');
    sessions.set(key, { id: user.id, until: Date.now() + ttl });
    res.cookie('rs_session', key, { ...cookie, maxAge: ttl }).json(account);
  });
  return router;
}
