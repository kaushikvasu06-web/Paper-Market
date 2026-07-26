import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { marketRequest } from './server/market.js';

// Serves /api/market locally with the same core the Vercel function uses,
// so the frontend has one code path in dev and production.
function marketApi() {
  const handler = async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const params = Object.fromEntries(url.searchParams);
    const { status, body } = await marketRequest(params);
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json');
    res.end(body);
  };
  return {
    name: 'papermarket-api',
    configureServer(server) {
      server.middlewares.use('/api/market', handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/market', handler);
    },
  };
}

export default defineConfig({
  plugins: [react(), marketApi()],
});
