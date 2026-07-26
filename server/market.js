// Shared market-data proxy core.
// Used by both the Vite dev middleware (vite.config.js) and the
// Vercel serverless function (api/market.js). Talks to Yahoo Finance's
// public, key-less endpoints and adds a small in-memory cache so we
// stay polite (and fast) no matter how often the UI polls.
//
// Transport note: we deliberately use node:https with agent:false rather
// than global fetch. Yahoo's edge (ATS) attaches rate-limit state to
// keep-alive connections; once undici's pooled connection gets a 429,
// every request reusing it keeps 429ing. Fresh connections avoid that.

import https from 'node:https';

const YF = 'https://query1.finance.yahoo.com';
const YF2 = 'https://query2.finance.yahoo.com';
// Yahoo rate-limits per (IP, User-Agent) pair. Identify honestly, and keep
// a spare identity for the mirror retry in case the primary gets throttled.
const UAS = [
  'PaperMarket/1.0 (educational paper-trading simulator)',
  'PaperMarket/1.0 (educational paper-trading simulator; retry)',
];

const cache = new Map(); // url -> { t, body }
const TTL = { chart: 30_000, spark: 30_000, search: 300_000 };
const MAX_CACHE = 300;

const SYM_RE = /^[A-Za-z0-9.^=\-]{1,12}$/;

function buildUrl(params) {
  const fn = params.fn;
  if (fn === 'chart') {
    const symbol = (params.symbol || '').trim();
    if (!SYM_RE.test(symbol)) return null;
    const range = params.range || '1d';
    const interval = params.interval || '5m';
    const q = new URLSearchParams({
      range,
      interval,
      includePrePost: 'false',
      events: 'div,split',
    });
    return `${YF}/v8/finance/chart/${encodeURIComponent(symbol)}?${q}`;
  }
  if (fn === 'spark') {
    const symbols = (params.symbols || '')
      .split(',')
      .map((s) => s.trim())
      .filter((s) => SYM_RE.test(s))
      .slice(0, 30);
    if (!symbols.length) return null;
    const q = new URLSearchParams({
      symbols: symbols.join(','),
      range: params.range || '1d',
      interval: params.interval || '15m',
    });
    return `${YF}/v8/finance/spark?${q}`;
  }
  if (fn === 'search') {
    const query = (params.q || '').trim().slice(0, 60);
    if (!query) return null;
    const q = new URLSearchParams({
      q: query,
      quotesCount: '8',
      newsCount: '0',
      listsCount: '0',
    });
    return `${YF}/v1/finance/search?${q}`;
  }
  return null;
}

// One request at a time with a small gap between upstream calls — the
// cache absorbs the app's polling, so this never becomes a bottleneck.
let chain = Promise.resolve();
let lastCall = 0;
const GAP = 300; // ms

function throttled(task) {
  const run = chain.then(async () => {
    const wait = lastCall + GAP - Date.now();
    if (wait > 0) await new Promise((res) => setTimeout(res, wait));
    lastCall = Date.now();
    return task();
  });
  chain = run.catch(() => {});
  return run;
}

function httpsGet(url, ua) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        agent: false, // fresh connection — see transport note above
        headers: {
          'User-Agent': ua,
          Accept: '*/*',
          'Accept-Language': 'en-US,en;q=0.9',
          'Accept-Encoding': 'identity',
        },
        timeout: 10_000,
      },
      (res) => {
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () =>
          resolve({ status: res.statusCode || 502, body: Buffer.concat(chunks).toString('utf8') })
        );
      }
    );
    req.on('timeout', () => req.destroy(new Error('timeout')));
    req.on('error', reject);
  });
}

export async function marketRequest(params) {
  const fn = params.fn;
  const url = buildUrl(params);
  if (!url) return { status: 400, body: JSON.stringify({ error: 'bad request' }) };

  const ttl = TTL[fn] ?? 30_000;
  const hit = cache.get(url);
  if (hit && Date.now() - hit.t < ttl) return { status: 200, body: hit.body, cached: true };

  // Retry once against the mirror host (with the spare identity) if the
  // primary is throttled/down.
  const attempts = [
    [url, UAS[0]],
    [url.replace(YF, YF2), UAS[1]],
  ];
  let lastStatus = 502;
  for (const [attempt, ua] of attempts) {
    try {
      const r = await throttled(() => httpsGet(attempt, ua));
      if (r.status >= 200 && r.status < 300) {
        if (cache.size >= MAX_CACHE) cache.delete(cache.keys().next().value);
        cache.set(url, { t: Date.now(), body: r.body });
        return { status: 200, body: r.body };
      }
      lastStatus = r.status;
      if (r.status !== 429 && r.status < 500) {
        // Hard client error (e.g. bad symbol) — no point retrying the mirror.
        if (hit) return { status: 200, body: hit.body, cached: true };
        return { status: r.status, body: JSON.stringify({ error: `upstream ${r.status}` }) };
      }
    } catch {
      lastStatus = 502;
    }
  }
  // Both hosts failed — serve stale if we have anything.
  if (hit) return { status: 200, body: hit.body, cached: true };
  return { status: lastStatus, body: JSON.stringify({ error: `upstream ${lastStatus}` }) };
}
