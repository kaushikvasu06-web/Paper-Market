// Frontend client for /api/market. Normalizes Yahoo's response shapes
// into small plain objects the UI can use directly.

const inflight = new Map();

async function getJSON(qs) {
  const url = `/api/market?${qs}`;
  if (inflight.has(url)) return inflight.get(url);
  const p = fetch(url)
    .then((r) => {
      if (!r.ok) throw new Error(`api ${r.status}`);
      return r.json();
    })
    .finally(() => inflight.delete(url));
  inflight.set(url, p);
  return p;
}

// ---- chart: full OHLCV series + quote meta for one symbol ----
export async function fetchChart(symbol, range = '1d', interval = '5m') {
  const j = await getJSON(
    `fn=chart&symbol=${encodeURIComponent(symbol)}&range=${range}&interval=${interval}`
  );
  const result = j?.chart?.result?.[0];
  if (!result) throw new Error(j?.chart?.error?.description || 'no data');
  const meta = result.meta || {};
  const ts = result.timestamp || [];
  const q = result.indicators?.quote?.[0] || {};
  // Shift timestamps so the chart displays the exchange's local time
  // (lightweight-charts renders unix time as UTC).
  const tzShift = meta.gmtoffset || 0;
  const candles = [];
  for (let i = 0; i < ts.length; i++) {
    const o = q.open?.[i], h = q.high?.[i], l = q.low?.[i], c = q.close?.[i];
    if (o == null || h == null || l == null || c == null) continue;
    candles.push({ time: ts[i] + tzShift, open: o, high: h, low: l, close: c, volume: q.volume?.[i] ?? 0 });
  }
  return {
    symbol: meta.symbol || symbol,
    name: meta.longName || meta.shortName || symbol,
    currency: meta.currency || 'USD',
    exchange: meta.fullExchangeName || meta.exchangeName || '',
    type: meta.instrumentType || 'EQUITY',
    price: meta.regularMarketPrice,
    previousClose: meta.chartPreviousClose ?? meta.previousClose,
    dayHigh: meta.regularMarketDayHigh,
    dayLow: meta.regularMarketDayLow,
    volume: meta.regularMarketVolume,
    week52High: meta.fiftyTwoWeekHigh,
    week52Low: meta.fiftyTwoWeekLow,
    marketTime: meta.regularMarketTime,
    candles,
  };
}

// ---- spark: batched close series + prev close for many symbols ----
export async function fetchSpark(symbols, range = '1d', interval = '15m') {
  if (!symbols.length) return {};
  const j = await getJSON(
    `fn=spark&symbols=${encodeURIComponent(symbols.join(','))}&range=${range}&interval=${interval}`
  );
  const out = {};
  for (const sym of symbols) {
    const d = j?.[sym];
    if (!d) continue;
    const closes = (d.close || []).filter((c) => c != null);
    if (!closes.length) continue;
    const last = closes[closes.length - 1];
    const prev = d.previousClose ?? d.chartPreviousClose ?? closes[0];
    out[sym] = {
      symbol: sym,
      price: last,
      previousClose: prev,
      change: last - prev,
      changePct: prev ? ((last - prev) / prev) * 100 : 0,
      series: closes,
    };
  }
  return out;
}

// ---- search: symbol lookup ----
export async function searchSymbols(query) {
  const j = await getJSON(`fn=search&q=${encodeURIComponent(query)}`);
  return (j?.quotes || [])
    .filter((q) => ['EQUITY', 'ETF', 'INDEX'].includes(q.quoteType) && q.symbol)
    .map((q) => ({
      symbol: q.symbol,
      name: q.longname || q.shortname || q.symbol,
      exchange: q.exchDisp || q.exchange || '',
      type: q.typeDisp || q.quoteType,
    }));
}
