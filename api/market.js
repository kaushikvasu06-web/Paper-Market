// Vercel serverless function: /api/market?fn=chart|spark|search&...
import { marketRequest } from '../server/market.js';

export default async function handler(req, res) {
  const params = req.query || {};
  const { status, body } = await marketRequest(params);
  res.setHeader('Content-Type', 'application/json');
  // Let Vercel's edge cache absorb repeated hits across visitors.
  res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=60');
  res.status(status).send(body);
}
