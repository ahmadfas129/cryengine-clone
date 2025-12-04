// Temporarily disabled i18n middleware to prevent 404 errors
// The language selector in Navigation still works via client-side routing
// To fully enable i18n, the app structure needs to be reorganized with [locale] folders

export default function middleware() {
    // No-op middleware - allows all routes to pass through normally
    return;
}

export const config = {
    matcher: []  // Don't match any routes
};
