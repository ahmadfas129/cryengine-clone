'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import './profile.css';

interface User {
    id: number;
    email: string;
    username: string;
    created_at: string;
    newsletter_subscribed: number;
}

export default function ProfilePage() {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const response = await fetch('/api/auth/session');
            const data = await response.json();

            if (!data.authenticated) {
                router.push('/login');
                return;
            }

            setUser(data.user);
            setLoading(false);
        } catch (error) {
            router.push('/login');
        }
    };

    const handleLogout = async () => {
        try {
            await fetch('/api/auth/logout', { method: 'POST' });
            router.push('/');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    if (loading) {
        return (
            <div className="profile-page">
                <div className="container">
                    <div className="loading">Loading...</div>
                </div>
            </div>
        );
    }

    if (!user) {
        return null;
    }

    return (
        <div className="profile-page">
            <div className="container">
                <div className="profile-header">
                    <h1>My Profile</h1>
                    <Button variant="danger" onClick={handleLogout}>
                        Log Out
                    </Button>
                </div>

                <div className="profile-grid">
                    <div className="profile-card">
                        <h2>Account Information</h2>
                        <div className="profile-info">
                            <div className="info-row">
                                <span className="info-label">Username:</span>
                                <span className="info-value">{user.username}</span>
                            </div>
                            <div className="info-row">
                                <span className="info-label">Email:</span>
                                <span className="info-value">{user.email}</span>
                            </div>
                            <div className="info-row">
                                <span className="info-label">Member Since:</span>
                                <span className="info-value">
                                    {new Date(user.created_at).toLocaleDateString()}
                                </span>
                            </div>
                            <div className="info-row">
                                <span className="info-label">Newsletter:</span>
                                <span className="info-value">
                                    {user.newsletter_subscribed ? 'Subscribed' : 'Not subscribed'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="profile-card">
                        <h2>Quick Links</h2>
                        <div className="quick-links">
                            <a href="/download" className="quick-link">
                                <span className="link-icon">⬇️</span>
                                <div>
                                    <h3>Download CRYENGINE</h3>
                                    <p>Get the latest version</p>
                                </div>
                            </a>
                            <a href="/docs" className="quick-link">
                                <span className="link-icon">📚</span>
                                <div>
                                    <h3>Documentation</h3>
                                    <p>Learn how to use CRYENGINE</p>
                                </div>
                            </a>
                            <a href="/tutorials" className="quick-link">
                                <span className="link-icon">🎓</span>
                                <div>
                                    <h3>Tutorials</h3>
                                    <p>Video guides and examples</p>
                                </div>
                            </a>
                            <a href="/asset-db" className="quick-link">
                                <span className="link-icon">🎨</span>
                                <div>
                                    <h3>Asset Database</h3>
                                    <p>Browse community assets</p>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
