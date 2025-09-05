import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

// Initialize and export a singleton connection using sqlite + sqlite3
export async function initDB() {
  const db = await open({
    filename: './users.db',
    driver: sqlite3.Database
  });
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);
  return db;
}
