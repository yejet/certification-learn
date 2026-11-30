import { questions } from '../../lib/bank';
export const GET = () => new Response(JSON.stringify(questions), { headers: { 'content-type': 'application/json' } });
