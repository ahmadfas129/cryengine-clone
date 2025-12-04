import bcrypt from 'bcryptjs';
import { randomBytes } from 'crypto';
import { getUser, getUserById, createUser as dbCreateUser, createSession as dbCreateSession, getSession, deleteSession } from './db';

const SALT_ROUNDS = 10;
const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 days

export interface User {
    id: number;
    email: string;
    password_hash: string;
    username: string;
    created_at: string;
    updated_at: string;
    newsletter_subscribed: number;
    role?: string;
}

export interface Session {
    id: string;
    user_id: number;
    expires_at: string;
    created_at: string;
}

// Hash password
export const hashPassword = async (password: string): Promise<string> => {
    return bcrypt.hash(password, SALT_ROUNDS);
};

// Verify password
export const verifyPassword = async (password: string, hash: string): Promise<boolean> => {
    return bcrypt.compare(password, hash);
};

// Generate session ID
export const generateSessionId = (): string => {
    return randomBytes(32).toString('hex');
};

// Create user
export const createUser = async (
    email: string,
    password: string,
    username: string,
    newsletterSubscribed: boolean = false
): Promise<{ success: boolean; userId?: number; error?: string }> => {
    try {
        // Check if user already exists
        const existingUser = getUser(email);
        if (existingUser) {
            return { success: false, error: 'Email already registered' };
        }

        // Hash password
        const passwordHash = await hashPassword(password);

        // Create user
        const result = dbCreateUser(email, passwordHash, username, newsletterSubscribed);

        return { success: true, userId: result.lastInsertRowid as number };
    } catch (error) {
        console.error('Error creating user:', error);
        return { success: false, error: 'Failed to create user' };
    }
};

// Login user
export const loginUser = async (
    email: string,
    password: string
): Promise<{ success: boolean; sessionId?: string; user?: Partial<User>; error?: string }> => {
    try {
        // Get user
        const user = getUser(email) as User | undefined;
        if (!user) {
            return { success: false, error: 'Invalid email or password' };
        }

        // Verify password
        const isValid = await verifyPassword(password, user.password_hash);
        if (!isValid) {
            return { success: false, error: 'Invalid email or password' };
        }

        // Create session
        const sessionId = generateSessionId();
        const expiresAt = new Date(Date.now() + SESSION_DURATION);
        dbCreateSession(sessionId, user.id, expiresAt);

        // Return user without password hash
        const { password_hash, ...userWithoutPassword } = user;

        return {
            success: true,
            sessionId,
            user: userWithoutPassword,
        };
    } catch (error) {
        console.error('Error logging in user:', error);
        return { success: false, error: 'Failed to login' };
    }
};

// Validate session
export const validateSession = (sessionId: string): { valid: boolean; user?: Partial<User> } => {
    try {
        const session = getSession(sessionId) as Session | undefined;
        if (!session) {
            return { valid: false };
        }

        // Check if session is expired
        const expiresAt = new Date(session.expires_at);
        if (expiresAt < new Date()) {
            deleteSession(sessionId);
            return { valid: false };
        }

        // Get user
        const user = getUserById(session.user_id) as User | undefined;
        if (!user) {
            return { valid: false };
        }

        // Return user without password hash
        const { password_hash, ...userWithoutPassword } = user;

        return { valid: true, user: userWithoutPassword };
    } catch (error) {
        console.error('Error validating session:', error);
        return { valid: false };
    }
};

// Logout user
export const logoutUser = (sessionId: string): boolean => {
    try {
        deleteSession(sessionId);
        return true;
    } catch (error) {
        console.error('Error logging out user:', error);
        return false;
    }
};

// Validate email format
export const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Validate password strength
export const isValidPassword = (password: string): { valid: boolean; error?: string } => {
    if (password.length < 8) {
        return { valid: false, error: 'Password must be at least 8 characters long' };
    }
    if (!/[A-Z]/.test(password)) {
        return { valid: false, error: 'Password must contain at least one uppercase letter' };
    }
    if (!/[a-z]/.test(password)) {
        return { valid: false, error: 'Password must contain at least one lowercase letter' };
    }
    if (!/[0-9]/.test(password)) {
        return { valid: false, error: 'Password must contain at least one number' };
    }
    return { valid: true };
};
