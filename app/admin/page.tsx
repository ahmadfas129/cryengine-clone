'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import './admin.css';

interface User {
    id: number;
    username: string;
    email: string;
    role: string;
    created_at: string;
}

export default function AdminDashboard() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [users, setUsers] = useState<User[]>([]);
    const [stats, setStats] = useState({
        totalUsers: 0,
        adminUsers: 0,
        regularUsers: 0,
    });

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const response = await fetch('/api/auth/session');
            const data = await response.json();

            if (!data.authenticated || data.user.role !== 'admin') {
                router.push('/admin/login');
                return;
            }

            // Fetch users data
            fetchUsers();
        } catch (error) {
            console.error('Auth check failed:', error);
            router.push('/admin/login');
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await fetch('/api/admin/users');
            const data = await response.json();

            if (response.ok) {
                setUsers(data.users);
                setStats({
                    totalUsers: data.users.length,
                    adminUsers: data.users.filter((u: User) => u.role === 'admin').length,
                    regularUsers: data.users.filter((u: User) => u.role === 'user').length,
                });
            }
        } catch (error) {
            console.error('Failed to fetch users:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="admin-page">
                <div className="admin-loading">Loading...</div>
            </div>
        );
    }

    return (
        <div className="admin-page">
            <div className="admin-header">
                <div className="container">
                    <h1>Admin Dashboard</h1>
                    <p>Manage your CRYENGINE platform</p>
                </div>
            </div>

            <div className="admin-content">
                <div className="container">
                    {/* Stats Grid */}
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-icon">👥</div>
                            <div className="stat-info">
                                <h3>{stats.totalUsers}</h3>
                                <p>Total Users</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon">⭐</div>
                            <div className="stat-info">
                                <h3>{stats.adminUsers}</h3>
                                <p>Admin Users</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon">👤</div>
                            <div className="stat-info">
                                <h3>{stats.regularUsers}</h3>
                                <p>Regular Users</p>
                            </div>
                        </div>
                    </div>

                    {/* Recent Users Table */}
                    <div className="admin-section">
                        <h2>Recent Users</h2>
                        <div className="table-container">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Username</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                        <th>Created At</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((user) => (
                                        <tr key={user.id}>
                                            <td>{user.id}</td>
                                            <td>{user.username}</td>
                                            <td>{user.email}</td>
                                            <td>
                                                <span className={`role-badge role-${user.role}`}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td>{new Date(user.created_at).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="admin-section">
                        <h2>Quick Actions</h2>
                        <div className="actions-grid">
                            <Link href="/pricing" className="action-card">
                                <div className="action-icon">💰</div>
                                <h3>View Pricing</h3>
                                <p>Manage pricing plans</p>
                            </Link>

                            <Link href="/showcase" className="action-card">
                                <div className="action-icon">🎮</div>
                                <h3>Showcase</h3>
                                <p>View game showcase</p>
                            </Link>

                            <Link href="/docs" className="action-card">
                                <div className="action-icon">📚</div>
                                <h3>Documentation</h3>
                                <p>Access documentation</p>
                            </Link>

                            <Link href="/" className="action-card">
                                <div className="action-icon">🏠</div>
                                <h3>Back to Site</h3>
                                <p>Return to homepage</p>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
