import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export async function POST(request: NextRequest) {
    try {
        const { planName } = await request.json();

        // Get the origin for success/cancel URLs
        const origin = request.headers.get('origin') || 'http://localhost:3000';

        // Determine pricing based on plan
        const planPricing = planName === 'Pro Plan'
            ? { amount: 9900, name: 'Pro Plan - Monthly Subscription' }
            : { amount: 19900, name: 'Enterprise Plan - Monthly Subscription' };

        // Create Stripe checkout session with inline price
        const session = await stripe.checkout.sessions.create({
            mode: 'subscription',
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: planPricing.name,
                            description: `${planName} - Professional game development tools and support`,
                        },
                        unit_amount: planPricing.amount,
                        recurring: {
                            interval: 'month',
                        },
                    },
                    quantity: 1,
                },
            ],
            success_url: `${origin}/pricing/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/pricing/cancel`,
            metadata: {
                planName: planName || 'Unknown Plan',
            },
        });

        return NextResponse.json({ sessionId: session.id, url: session.url });
    } catch (error: any) {
        console.error('Stripe checkout error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to create checkout session' },
            { status: 500 }
        );
    }
}
