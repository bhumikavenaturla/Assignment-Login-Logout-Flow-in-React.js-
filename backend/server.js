import express from 'express';
import session from 'express-session';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import authRouter from './routes/auth.js';

const app = express();
const PORT = process.env.PORT || 4000;
const ORIGIN = process.env.ORIGIN || 'http://localhost:5173';

app.use(cors({
  origin: ORIGIN,
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.set('trust proxy', 1);
app.use(session({
  name: 'sid',
  secret: process.env.SESSION_SECRET || 'dev_secret_change_me',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false, // set to true if behind HTTPS in production
    sameSite: 'lax',
    maxAge: 1000 * 60 * 60 * 24 * 3 // 3 days
  }
}));

app.get('/', (_req, res) => {
  res.json({ status: 'ok', message: 'Auth API running' });
});

app.use('/api/auth', authRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
