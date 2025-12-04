import { NextRequest, NextResponse } from 'next/server';
import { validateSession } from '@/lib/auth';

export async function GET(request: NextRequest) {
    try {
        const sessionId = request.cookies.get('session')?.value;

        if (!sessionId) {
            return NextResponse.json(
                { authenticated: false },
                { status: 401 }
            );
        }

        // Validate session
        const { valid, user } = validateSession(sessionId);

        if (!valid) {
            return NextResponse.json(
                { authenticated: false },
                { status: 401 }
            );
        }

        return NextResponse.json({
            authenticated: true,
            user,
        });
    } catch (error) {
        console.error('Session validation error:', error);
        return NextResponse.json(
            { authenticated: false },
            { status: 500 }
        );
    }
}
