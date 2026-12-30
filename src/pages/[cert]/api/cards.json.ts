import type { APIRoute } from 'astro';
import { cardsOf } from '../../../lib/bank';
import { certPaths } from '../../../lib/certs';
export const getStaticPaths = certPaths;
export const GET: APIRoute = ({ params }) => new Response(JSON.stringify(cardsOf(params.cert!)), { headers: { 'content-type': 'application/json' } });
