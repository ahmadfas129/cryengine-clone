import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'database', 'cryengine.db');
const db = new Database(dbPath);

async function createAdminUser() {
    const email = 'admin@sdkgameng.com';
    const password = '@Abc123456';
    const username = 'admin';

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    try {
        // Check if admin already exists
        const existing = db.prepare('SELECT * FROM users WHERE email = ?').get(email);

        if (existing) {
            console.log('Admin user already exists');
            return;
        }

        // Insert admin user
        const stmt = db.prepare(`
      INSERT INTO users (username, email, password_hash, role)
      VALUES (?, ?, ?, 'admin')
    `);

        stmt.run(username, email, hashedPassword);
        console.log('✅ Admin user created successfully!');
        console.log('Email:', email);
        console.log('Password:', password);
    } catch (error) {
        console.error('Error creating admin user:', error);
    } finally {
        db.close();
    }
}

createAdminUser();
