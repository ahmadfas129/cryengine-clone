import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'database', 'cryengine.db');
const db = new Database(dbPath);

async function migrateAndCreateAdmin() {
    try {
        // Check if role column exists
        const tableInfo = db.prepare("PRAGMA table_info(users)").all() as any[];
        const hasRole = tableInfo.some(col => col.name === 'role');

        if (!hasRole) {
            console.log('Adding role column to users table...');
            db.prepare("ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'user'").run();
            console.log('✅ Role column added');
        } else {
            console.log('Role column already exists');
        }

        // Check if admin user exists
        const admin = db.prepare('SELECT * FROM users WHERE email = ?').get('admin@sdkgameng.com');

        if (admin) {
            console.log('Admin user already exists');
            // Update role to admin if needed
            db.prepare('UPDATE users SET role = ? WHERE email = ?').run('admin', 'admin@sdkgameng.com');
            console.log('✅ Admin role updated');
        } else {
            // Create admin user
            const email = 'admin@sdkgameng.com';
            const password = '@Abc123456';
            const username = 'admin';
            const hashedPassword = await bcrypt.hash(password, 10);

            db.prepare(`
        INSERT INTO users (username, email, password_hash, role)
        VALUES (?, ?, ?, 'admin')
      `).run(username, email, hashedPassword);

            console.log('✅ Admin user created successfully!');
            console.log('Email:', email);
            console.log('Password:', password);
        }
    } catch (error) {
        console.error('Migration error:', error);
    } finally {
        db.close();
    }
}

migrateAndCreateAdmin();
