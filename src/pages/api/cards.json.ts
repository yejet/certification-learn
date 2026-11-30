import { cards } from '../../lib/bank';
export const GET = () => new Response(JSON.stringify(cards), { headers: { 'content-type': 'application/json' } });
