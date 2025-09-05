import { Router } from 'express';
import bcrypt from 'bcrypt';
import { initDB } from '../db.js';

const router = Router();

// helper to ensure DB connection exists
async function getDB() {
  if (!router.db) {
    router.db = await initDB();
  }
  return router.db;
}

// Middleware: require auth
function requireAuth(req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }
  return res.status(401).json({ error: 'Unauthorized' });
}

// Register
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    const db = await getDB();
    const existing = await db.get('SELECT id FROM users WHERE email = ?', email);
    if (existing) {
      return res.status(409).json({ error: 'Email already registered' });
    }
    const password_hash = await bcrypt.hash(password, 10);
    const result = await db.run('INSERT INTO users (email, password_hash) VALUES (?, ?)', email, password_hash);
    const user = { id: result.lastID, email };
    req.session.user = user;
    return res.status(201).json({ user });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    const db = await getDB();
    const row = await db.get('SELECT * FROM users WHERE email = ?', email);
    if (!row) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    const ok = await bcrypt.compare(password, row.password_hash);
    if (!ok) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    const user = { id: row.id, email: row.email };
    req.session.user = user;
    return res.json({ user });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// Current session
router.get('/me', (req, res) => {
  if (req.session && req.session.user) {
    return res.json({ user: req.session.user });
  }
  return res.status(200).json({ user: null });
});

// Protected example
router.get('/dashboard', requireAuth, (req, res) => {
  res.json({ message: `Welcome ${req.session.user.email}! This is protected data.` });
});

// Logout
router.post('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Could not log out' });
    }
    res.clearCookie('sid');
    return res.json({ ok: true });
  });
});

export default router;
