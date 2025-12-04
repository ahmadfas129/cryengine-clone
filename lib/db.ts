import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const dbPath = path.join(process.cwd(), 'database', 'cryengine.db');
const schemaPath = path.join(process.cwd(), 'database', 'schema.sql');

// Ensure database directory exists
const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
}

// Initialize database connection
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

// Initialize schema if database is new
const initializeDatabase = () => {
    const schema = fs.readFileSync(schemaPath, 'utf-8');
    db.exec(schema);
};

// Check if tables exist, if not initialize
const tableExists = db.prepare(
    "SELECT name FROM sqlite_master WHERE type='table' AND name='users'"
).get();

if (!tableExists) {
    initializeDatabase();
}

export default db;

// Helper functions for common database operations
export const getUser = (email: string) => {
    return db.prepare('SELECT * FROM users WHERE email = ?').get(email);
};

export const getUserById = (id: number) => {
    return db.prepare('SELECT * FROM users WHERE id = ?').get(id);
};

export const createUser = (email: string, passwordHash: string, username: string, newsletterSubscribed: boolean = false) => {
    const stmt = db.prepare(
        'INSERT INTO users (email, password_hash, username, newsletter_subscribed) VALUES (?, ?, ?, ?)'
    );
    return stmt.run(email, passwordHash, username, newsletterSubscribed ? 1 : 0);
};

export const createSession = (sessionId: string, userId: number, expiresAt: Date) => {
    const stmt = db.prepare(
        'INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)'
    );
    return stmt.run(sessionId, userId, expiresAt.toISOString());
};

export const getSession = (sessionId: string) => {
    return db.prepare('SELECT * FROM sessions WHERE id = ?').get(sessionId);
};

export const deleteSession = (sessionId: string) => {
    return db.prepare('DELETE FROM sessions WHERE id = ?').run(sessionId);
};

export const cleanExpiredSessions = () => {
    return db.prepare('DELETE FROM sessions WHERE expires_at < datetime("now")').run();
};
