'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import './pricing.css';

export default function PricingPage() {
    const [loading, setLoading] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleCheckout = async (plan: 'pro' | 'enterprise') => {
        try {
            setLoading(plan);
            setError(null);

            const planName = plan === 'pro' ? 'Pro Plan' : 'Enterprise Plan';

            const response = await fetch('/api/stripe/create-checkout-session', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    planName,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to create checkout session');
            }

            // Redirect to Stripe Checkout
            if (data.url) {
                window.location.href = data.url;
            } else {
                throw new Error('No checkout URL returned');
            }
        } catch (err: any) {
            console.error('Checkout error:', err);
            setError(err.message || 'Failed to start checkout');
            setLoading(null);
        }
    };

    return (
        <div className="pricing-page">
            <section className="pricing-hero">
                <div className="container">
                    <h1>Choose Your Plan</h1>
                    <p>Select the perfect plan for your game development needs</p>
                </div>
            </section>

            <section className="pricing-section">
                <div className="container">
                    {error && (
                        <div className="pricing-error">
                            <p>{error}</p>
                            <button onClick={() => setError(null)}>Dismiss</button>
                        </div>
                    )}

                    <div className="pricing-grid">
                        {/* Free Tier */}
                        <div className="pricing-card">
                            <div className="pricing-header">
                                <h3>Free</h3>
                                <div className="pricing-price">
                                    <span className="price-amount">$0</span>
                                    <span className="price-period">/month</span>
                                </div>
                                <p className="pricing-description">Perfect for indie developers and hobbyists</p>
                            </div>

                            <ul className="pricing-features">
                                <li>✓ Full engine access</li>
                                <li>✓ All core features</li>
                                <li>✓ Community support</li>
                                <li>✓ Basic documentation</li>
                                <li>✓ 5% royalty after $5K revenue</li>
                                <li>✓ Unlimited projects</li>
                            </ul>

                            <Link href="/download">
                                <Button variant="secondary" size="lg" fullWidth>
                                    Get Started
                                </Button>
                            </Link>
                        </div>

                        {/* Pro Tier - Recommended */}
                        <div className="pricing-card pricing-card-featured">
                            <div className="pricing-badge">Recommended</div>
                            <div className="pricing-header">
                                <h3>Pro</h3>
                                <div className="pricing-price">
                                    <span className="price-amount">$99</span>
                                    <span className="price-period">/month</span>
                                </div>
                                <p className="pricing-description">For professional studios and teams</p>
                            </div>

                            <ul className="pricing-features">
                                <li>✓ Everything in Free</li>
                                <li>✓ Priority support</li>
                                <li>✓ Advanced tools & plugins</li>
                                <li>✓ Premium documentation</li>
                                <li>✓ 3% royalty rate</li>
                                <li>✓ Source code access</li>
                                <li>✓ Early feature access</li>
                                <li>✓ Team collaboration tools</li>
                            </ul>

                            <Button
                                variant="premium"
                                size="lg"
                                fullWidth
                                onClick={() => handleCheckout('pro')}
                                disabled={loading !== null}
                            >
                                {loading === 'pro' ? 'Processing...' : 'Start Pro Plan'}
                            </Button>
                        </div>

                        {/* Enterprise Tier */}
                        <div className="pricing-card">
                            <div className="pricing-header">
                                <h3>Enterprise</h3>
                                <div className="pricing-price">
                                    <span className="price-amount">Custom</span>
                                </div>
                                <p className="pricing-description">Tailored solutions for large organizations</p>
                            </div>

                            <ul className="pricing-features">
                                <li>✓ Everything in Pro</li>
                                <li>✓ Dedicated support team</li>
                                <li>✓ Custom licensing terms</li>
                                <li>✓ On-premise deployment</li>
                                <li>✓ Custom royalty agreement</li>
                                <li>✓ Training & onboarding</li>
                                <li>✓ SLA guarantees</li>
                                <li>✓ Custom integrations</li>
                            </ul>

                            <Link href="/enterprise">
                                <Button variant="ghost" size="lg" fullWidth>
                                    Contact Sales
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* FAQ Section */}
                    <div className="pricing-faq">
                        <h2>Frequently Asked Questions</h2>
                        <div className="faq-grid">
                            <div className="faq-item">
                                <h4>What is the royalty structure?</h4>
                                <p>Free tier: 5% royalty after first $5K revenue per project. Pro tier: 3% royalty. Enterprise: Custom terms.</p>
                            </div>
                            <div className="faq-item">
                                <h4>Can I switch plans later?</h4>
                                <p>Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
                            </div>
                            <div className="faq-item">
                                <h4>What payment methods do you accept?</h4>
                                <p>We accept all major credit cards through Stripe, PayPal, and wire transfers for Enterprise customers.</p>
                            </div>
                            <div className="faq-item">
                                <h4>Is there a free trial for Pro?</h4>
                                <p>Yes! We offer a 30-day free trial for the Pro plan with no credit card required.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
