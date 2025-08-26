import sqlite3 from 'sqlite3';
import { promises as fs } from 'fs';
import path from 'path';
import config from '../../config/index.js';

const dbPath = path.resolve(process.cwd(), config.database.filename);

// Ensure database directory exists
const dbDir = path.dirname(dbPath);
try {
  await fs.access(dbDir);
} catch {
  await fs.mkdir(dbDir, { recursive: true });
}

const db = new sqlite3.Database(dbPath);

// Initialize database tables
db.serialize(() => {
  // Webhook events table for idempotency
  db.run(`CREATE TABLE IF NOT EXISTS webhook_events (
    id TEXT PRIMARY KEY,
    event_type TEXT NOT NULL,
    payload TEXT NOT NULL,
    signature TEXT NOT NULL,
    processed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Transactions table
  db.run(`CREATE TABLE IF NOT EXISTS transactions (
    id TEXT PRIMARY KEY,
    amount REAL NOT NULL,
    currency TEXT NOT NULL,
    created_at_time INTEGER NOT NULL,
    timestamp INTEGER NOT NULL,
    cause TEXT,
    full_name TEXT,
    account_name TEXT,
    invoice_url TEXT,
    status TEXT DEFAULT 'received',
    processed_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  console.log('✅ Database tables created successfully');
});

export default db;