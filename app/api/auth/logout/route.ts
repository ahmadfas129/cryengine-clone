import { NextRequest, NextResponse } from 'next/server';
import { logoutUser } from '@/lib/auth';

export async function POST(request: NextRequest) {
    try {
        const sessionId = request.cookies.get('session')?.value;

        if (!sessionId) {
            return NextResponse.json(
                { error: 'No active session' },
                { status: 401 }
            );
        }

        // Logout user
        logoutUser(sessionId);

        // Create response and clear session cookie
        const response = NextResponse.json({
            success: true,
            message: 'Logged out successfully',
        });

        response.cookies.delete('session');

        return response;
    } catch (error) {
        console.error('Logout error:', error);
        return NextResponse.json(
            { error: 'An error occurred during logout' },
            { status: 500 }
        );
    }
}
