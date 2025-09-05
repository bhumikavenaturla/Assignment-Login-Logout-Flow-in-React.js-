# Login & Logout Flow — React.js + Node.js + SQLite

A minimal full-stack authentication system for your assessment.

## Features
- Register (email + password)
- Login (session-based, cookie persisted)
- Session check (`/api/auth/me`)
- Logout (destroys session and clears cookie)
- Protected route example (`/api/auth/dashboard`) + React `/dashboard`

## Tech
- **Frontend:** React + Vite, React Router, Axios
- **Backend:** Node.js, Express
- **DB:** SQLite (file `users.db` auto-created)
- **Security:** bcrypt password hashing, cookie sessions

## Quick Start

### 1) Backend
```bash
cd backend
npm install
# optional: set env (adjust for prod)
# export SESSION_SECRET="change_me" OR set in Windows: set SESSION_SECRET=change_me
npm start
```
- Runs on **http://localhost:4000**

### 2) Frontend
```bash
cd frontend
npm install
# optional: copy env
cp .env.example .env
# update VITE_API_URL if backend hosted elsewhere
npm run dev
```
- Opens at **http://localhost:5173**

> CORS is already configured to allow cookies from http://localhost:5173

## Project Structure
```
backend/
  server.js
  db.js
  routes/auth.js
  package.json
frontend/
  index.html
  vite.config.js
  package.json
  src/
    main.jsx
    App.jsx
    components/
      Login.jsx
      Register.jsx
      Dashboard.jsx
```

## API Endpoints
- `POST /api/auth/register` — { email, password }
- `POST /api/auth/login` — { email, password }
- `GET  /api/auth/me` — returns current user or null
- `GET  /api/auth/dashboard` — protected sample
- `POST /api/auth/logout` — destroys session

## Notes
- Sessions use in-memory store (sufficient for assignment). For production, use a persistent session store.
- Passwords are hashed with **bcrypt**.
- Emails are enforced unique at DB level; duplicate registration returns **409**.

## Deploy (High Level)
- Backend: Render/Fly/Heroku. Set `ORIGIN` to your frontend URL, `SESSION_SECRET` to a strong value, enable HTTPS (set `cookie.secure: true`).
- Frontend: Netlify/Vercel. Set `VITE_API_URL` env to your deployed backend API base URL.
- Update CORS `ORIGIN` as needed.

## Screen Recording
- Start both apps, register, login, refresh, visit `/dashboard`, then logout.
- Use any screen recorder (Loom, OBS, etc.)

Good luck!
```
