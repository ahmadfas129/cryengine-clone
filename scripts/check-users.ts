import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'database', 'cryengine.db');
const db = new Database(dbPath);

try {
    // Check all users
    const users = db.prepare('SELECT id, username, email, role FROM users').all();
    console.log('All users in database:');
    console.log(users);

    // Check specifically for admin user
    const admin = db.prepare('SELECT * FROM users WHERE email = ?').get('admin@sdkgameng.com');
    console.log('\nAdmin user details:');
    console.log(admin);
} catch (error) {
    console.error('Error checking database:', error);
} finally {
    db.close();
}
