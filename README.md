# 📰 PaperMarket

**Real prices. Paper money.** A stock-market simulator for learning how markets work —
live real-world market data, V$100,000 of virtual cash, and zero ways to spend a real cent.

## What it does

- **Live markets** — quotes, sparklines and charts for any stock, ETF or index Yahoo Finance
  knows about (searchable worldwide). Indices strip, scrolling ticker tape, market open/closed
  status.
- **Paper trading** — buy/sell with virtual money at the last traded price. Fractional shares,
  buy by share count or V$ amount, cash/position validation, average cost, realized &
  unrealized P&L, order history, allocation donut, equity curve vs. your V$100k start.
- **Learn** — 8 lessons (what a stock is → valuation basics), each with a quiz; a 34-term
  glossary; plain-English `?` tooltips on every stat; educational nudges in context (e.g. why
  an index isn't tradable, concentration warnings).
- Everything persists in `localStorage`. One click resets the account (lessons survive).

## Stack

- React 19 (JavaScript) + Vite, react-router 7
- [lightweight-charts](https://github.com/tradingview/lightweight-charts) v5 (candles, area,
  volume, baseline equity curve) — hand-rolled SVG for sparklines & donut
- Hand-written CSS: a "financial newspaper" design — cream paper (SVG-noise grain), Fraunces
  serif mastheads, IBM Plex Mono tabular numerals, hairline rules
- No database, no accounts, no API keys

## Market data

Yahoo Finance's public chart/spark/search endpoints, via a tiny same-origin proxy
(`server/market.js`) used two ways:

- **dev** — Vite middleware (`vite.config.js`)
- **prod** — Vercel serverless function (`api/market.js`)

The proxy caches 30 s, serializes upstream calls (300 ms gap), retries on the mirror host,
and serves stale data if Yahoo hiccups.

Hard-won upstream lessons encoded in the proxy:

1. Yahoo rate-limits per **(IP, User-Agent)** pair — burn one UA with a request storm and
   only that UA is blocked. The proxy identifies as `PaperMarket/1.0` with a spare identity
   for retries.
2. Yahoo's edge attaches 429 state to **keep-alive connections** — undici's pooled sockets
   stay poisoned once flagged. The proxy uses `node:https` with `agent: false` (fresh
   connection per request) instead of global `fetch`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5177
```

Deploy: push to Vercel as-is (`vercel.json` routes `/api/market` to the function and
everything else to the SPA).

## Disclaimer

Educational simulation only. Not a brokerage, not financial advice. Quotes may be delayed a
few minutes depending on exchange. No real money can be deposited, traded, won or lost here.
