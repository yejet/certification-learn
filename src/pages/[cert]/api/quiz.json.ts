import type { APIRoute } from 'astro';
import { questionsOf } from '../../../lib/bank';
import { certPaths } from '../../../lib/certs';
export const getStaticPaths = certPaths;
export const GET: APIRoute = ({ params }) => new Response(JSON.stringify(questionsOf(params.cert!)), { headers: { 'content-type': 'application/json' } });
