'use client';

import Link from 'next/link';
import './cancel.css';

export default function CancelPage() {
    return (
        <div className="cancel-container">
            <div className="cancel-content">
                <div className="cancel-icon">
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                        <circle cx="40" cy="40" r="40" fill="url(#cancelGradient)" fillOpacity="0.1" />
                        <path d="M30 30L50 50M50 30L30 50" stroke="url(#cancelGradient)" strokeWidth="4" strokeLinecap="round" />
                        <defs>
                            <linearGradient id="cancelGradient" x1="0" y1="0" x2="80" y2="80">
                                <stop offset="0%" stopColor="#f59e0b" />
                                <stop offset="100%" stopColor="#d97706" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>

                <h1 className="cancel-title">Payment Cancelled</h1>
                <p className="cancel-message">
                    Your payment was cancelled. No charges have been made to your account.
                </p>

                <div className="cancel-info">
                    <h3>What happened?</h3>
                    <p>You cancelled the checkout process before completing your payment.</p>
                </div>

                <div className="cancel-actions">
                    <Link href="/pricing" className="btn-primary">
                        Try Again
                    </Link>
                    <Link href="/" className="btn-secondary">
                        Go to Homepage
                    </Link>
                </div>

                <div className="cancel-help">
                    <p>Need help? <Link href="/contact">Contact our support team</Link></p>
                </div>
            </div>
        </div>
    );
}
