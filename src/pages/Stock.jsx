// Stock detail: live chart with range/type controls, key stats with
// plain-English tooltips, your position, and the trade panel.

import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import PriceChart from '../components/PriceChart';
import TradePanel from '../components/TradePanel';
import InfoTip from '../components/InfoTip';
import { fetchChart } from '../lib/api';
import { useQuotes } from '../lib/useQuotes';
import { useStore } from '../lib/store';
import { rememberName } from '../lib/names';
import { vmoney, price, pct, compactNum, changeClass, shares as fmtShares } from '../lib/format';

const RANGES = [
  { key: '1D', range: '1d', interval: '5m', intraday: true },
  { key: '5D', range: '5d', interval: '15m', intraday: true },
  { key: '1M', range: '1mo', interval: '1d' },
  { key: '6M', range: '6mo', interval: '1d' },
  { key: 'YTD', range: 'ytd', interval: '1d' },
  { key: '1Y', range: '1y', interval: '1d' },
  { key: '5Y', range: '5y', interval: '1wk' },
  { key: 'MAX', range: 'max', interval: '1mo' },
];

export default function Stock() {
  const { symbol: raw } = useParams();
  const symbol = decodeURIComponent(raw || '').toUpperCase();
  const { state, dispatch } = useStore();
  const [rangeKey, setRangeKey] = useState('1D');
  const [mode, setMode] = useState('area');
  const [data, setData] = useState(null);
  const [err, setErr] = useState(null);

  const rangeCfg = RANGES.find((r) => r.key === rangeKey) || RANGES[0];

  // Day change always comes from a 1d spark, independent of chart range.
  const { quotes } = useQuotes([symbol], { every: 60_000 });
  const day = quotes[symbol];

  useEffect(() => {
    let dead = false;
    setErr(null);
    setData(null);
    async function run() {
      try {
        const d = await fetchChart(symbol, rangeCfg.range, rangeCfg.interval);
        if (!dead) {
          setData(d);
          if (d.name && d.name !== symbol) rememberName(symbol, d.name);
        }
      } catch (e) {
        if (!dead) setErr(e.message || 'failed to load');
      }
    }
    run();
    const t = setInterval(() => !document.hidden && run(), 60_000);
    return () => {
      dead = true;
      clearInterval(t);
    };
  }, [symbol, rangeCfg.range, rangeCfg.interval]);

  const last = day?.price ?? data?.price;
  const dayChange = day ? day.change : data ? last - data.previousClose : null;
  const dayPct = day ? day.changePct : data?.previousClose ? (dayChange / data.previousClose) * 100 : null;

  const pos = state.positions[symbol];
  const watching = state.watchlist.includes(symbol);
  const isIndex = data?.type === 'INDEX' || symbol.startsWith('^');
  const cls = changeClass(dayChange);

  const stats = useMemo(() => {
    if (!data) return [];
    return [
      { label: 'Previous close', tip: 'Previous close', val: price(data.previousClose) },
      { label: 'Day range', tip: 'Open / Close', val: data.dayLow ? `${price(data.dayLow)} – ${price(data.dayHigh)}` : '—' },
      { label: '52-week range', tip: '52-week range', val: data.week52Low ? `${price(data.week52Low)} – ${price(data.week52High)}` : '—' },
      { label: 'Volume', tip: 'Volume', val: compactNum(data.volume) },
      { label: 'Exchange', val: data.exchange || '—' },
      { label: 'Currency', val: data.currency },
    ];
  }, [data]);

  if (err) {
    return (
      <div className="page">
        <div className="card empty-card">
          <h2 className="serif">Couldn&rsquo;t find &ldquo;{symbol}&rdquo;</h2>
          <p>{String(err)}. Double-check the ticker symbol, or search above.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page stock-page">
      <div className="stock-main">
        <header className="stock-head">
          <div>
            <h1 className="serif">
              {data?.name || symbol}
              <button
                className={`star big ${watching ? 'on' : ''}`}
                title={watching ? 'Remove from watchlist' : 'Add to watchlist'}
                onClick={() => dispatch({ type: 'TOGGLE_WATCH', symbol })}
              >
                {watching ? '★' : '☆'}
              </button>
            </h1>
            <p className="stock-sub">
              <span className="mono sym">{symbol}</span>
              {data?.exchange && <> · {data.exchange}</>}
              {data?.type && <span className="chip-type">{data.type}</span>}
            </p>
          </div>
          <div className="stock-price">
            <span className="big mono">{last != null ? price(last) : '…'}</span>
            <span className={`mono delta ${cls}`}>
              {dayChange != null ? `${dayChange >= 0 ? '+' : '−'}${price(Math.abs(dayChange))} (${pct(dayPct)})` : ''}
              <small> today</small>
            </span>
          </div>
        </header>

        <div className="chart-controls">
          <div className="range-tabs" role="tablist">
            {RANGES.map((r) => (
              <button
                key={r.key}
                role="tab"
                aria-selected={rangeKey === r.key}
                className={rangeKey === r.key ? 'on' : ''}
                onClick={() => setRangeKey(r.key)}
              >
                {r.key}
              </button>
            ))}
          </div>
          <div className="mode-tabs">
            <button className={mode === 'area' ? 'on' : ''} onClick={() => setMode('area')}>Line</button>
            <button className={mode === 'candles' ? 'on' : ''} onClick={() => setMode('candles')}>
              Candles <InfoTip term="Candlestick" />
            </button>
          </div>
        </div>

        {data ? (
          data.candles.length ? (
            <PriceChart candles={data.candles} mode={mode} intraday={!!rangeCfg.intraday} />
          ) : (
            <div className="card empty-card">No chart data for this range.</div>
          )
        ) : (
          <div className="pricechart chart-loading">Loading chart…</div>
        )}

        <section className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <dt>
                {s.label} {s.tip && <InfoTip term={s.tip} />}
              </dt>
              <dd className="mono">{s.val}</dd>
            </div>
          ))}
        </section>
      </div>

      <aside className="stock-side">
        {pos && (
          <div className="card position-card">
            <h3 className="card-title">Your position</h3>
            <dl className="account-rows">
              <div><dt>Shares</dt><dd className="mono">{fmtShares(pos.shares)}</dd></div>
              <div><dt>Avg cost</dt><dd className="mono">{price(pos.costBasis / pos.shares)}</dd></div>
              <div><dt>Market value</dt><dd className="mono">{last != null ? vmoney(pos.shares * last) : '—'}</dd></div>
              <div>
                <dt>Unrealized P&amp;L <InfoTip term="Unrealized P&L" /></dt>
                <dd className={`mono ${last != null ? changeClass(pos.shares * last - pos.costBasis) : ''}`}>
                  {last != null ? vmoney(pos.shares * last - pos.costBasis, { sign: true }) : '—'}
                </dd>
              </div>
            </dl>
          </div>
        )}

        {isIndex ? (
          <div className="card promo-card">
            <h3 className="card-title">Indices aren&rsquo;t tradable</h3>
            <p>
              An index like {data?.name || symbol} is a <em>measurement</em>, not a security — you
              can&rsquo;t buy it directly. Funds that track it (like <strong>SPY</strong> for the
              S&amp;P 500) trade like normal stocks.
            </p>
          </div>
        ) : (
          <TradePanel symbol={symbol} name={data?.name || symbol} last={last} />
        )}
      </aside>
    </div>
  );
}
