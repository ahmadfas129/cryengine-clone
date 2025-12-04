'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import './success.css';

export default function SuccessPage() {
    const searchParams = useSearchParams();
    const sessionId = searchParams.get('session_id');

    return (
        <div className="success-container">
            <div className="success-content">
                <div className="success-icon">
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                        <circle cx="40" cy="40" r="40" fill="url(#successGradient)" fillOpacity="0.1" />
                        <path d="M25 40L35 50L55 30" stroke="url(#successGradient)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                        <defs>
                            <linearGradient id="successGradient" x1="0" y1="0" x2="80" y2="80">
                                <stop offset="0%" stopColor="#10b981" />
                                <stop offset="100%" stopColor="#059669" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>

                <h1 className="success-title">Payment Successful!</h1>
                <p className="success-message">
                    Thank you for your purchase. Your subscription has been activated.
                </p>

                {sessionId && (
                    <div className="session-info">
                        <p className="session-label">Session ID:</p>
                        <p className="session-id">{sessionId}</p>
                    </div>
                )}

                <div className="success-actions">
                    <Link href="/" className="btn-primary">
                        Go to Homepage
                    </Link>
                    <Link href="/pricing" className="btn-secondary">
                        View Pricing
                    </Link>
                </div>

                <div className="success-note">
                    <p>You will receive a confirmation email shortly with your subscription details.</p>
                </div>
            </div>
        </div>
    );
}
