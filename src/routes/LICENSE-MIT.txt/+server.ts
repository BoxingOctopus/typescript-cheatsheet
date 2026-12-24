// Serves the root LICENSE-MIT, so the footer link works without GitHub access.
import license from '../../../LICENSE-MIT?raw';

export const prerender = true;

export const GET = () => new Response(license, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
