// The only paths the container serves the public. Anything else (mostly bots probing
// random URLs) gets a 404 from the Worker, so it does not wake the container or keep it
// awake. Keep this in step with the routes in backend/src/app/main.py.
const EXACT_PATHS = new Set(['/health', '/health/detailed', '/docs', '/docs/oauth2-redirect', '/redoc', '/openapi.json']);

// Each prefix matches itself and anything under it, such as /api/v1/conversations/{id}.
const PREFIXES = ['/api/v1/chat', '/api/v1/admin', '/api/v1/conversations'];

export function servedByContainer(pathname: string): boolean {
	if (EXACT_PATHS.has(pathname)) return true;

	return PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}
