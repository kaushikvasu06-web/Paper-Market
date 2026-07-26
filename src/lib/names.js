// Symbol → company-name cache. Seeded with common tickers, then grows as
// the user searches / visits stock pages. Persisted so watchlist rows can
// show names without extra API calls.

const SEED = {
  AAPL: 'Apple Inc.',
  MSFT: 'Microsoft Corporation',
  NVDA: 'NVIDIA Corporation',
  GOOGL: 'Alphabet Inc.',
  AMZN: 'Amazon.com, Inc.',
  TSLA: 'Tesla, Inc.',
  META: 'Meta Platforms, Inc.',
  SPY: 'S&P 500 ETF (SPDR)',
  QQQ: 'Nasdaq-100 ETF (Invesco)',
  '^GSPC': 'S&P 500',
  '^DJI': 'Dow Jones Industrial Average',
  '^IXIC': 'NASDAQ Composite',
  '^RUT': 'Russell 2000',
};

const KEY = 'papermarket-names';
let cache = { ...SEED };
try {
  cache = { ...SEED, ...(JSON.parse(localStorage.getItem(KEY)) || {}) };
} catch {}

export function nameFor(symbol) {
  return cache[symbol] || '';
}

export function rememberName(symbol, name) {
  if (!symbol || !name || cache[symbol] === name) return;
  cache[symbol] = name;
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {}
}
