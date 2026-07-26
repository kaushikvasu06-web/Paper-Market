// Front page: indices, watchlist with live sparklines, account summary,
// and a nudge toward the Learn section.

import { Link, useNavigate } from 'react-router-dom';
import SearchBox from '../components/SearchBox';
import Sparkline from '../components/Sparkline';
import { useStore, computePortfolio, STARTING_CASH } from '../lib/store';
import { useQuotes } from '../lib/useQuotes';
import { nameFor } from '../lib/names';
import { vmoney, price, pct, changeClass } from '../lib/format';
import { LESSONS } from '../data/lessons';

const INDICES = [
  { sym: '^GSPC', label: 'S&P 500' },
  { sym: '^DJI', label: 'Dow Jones' },
  { sym: '^IXIC', label: 'NASDAQ' },
  { sym: '^RUT', label: 'Russell 2000' },
];

export default function Markets() {
  const { state, dispatch } = useStore();
  const nav = useNavigate();
  const posSymbols = Object.keys(state.positions);
  const watchSymbols = [...new Set([...state.watchlist, ...posSymbols])];
  const allSymbols = [...new Set([...INDICES.map((i) => i.sym), ...watchSymbols])];
  const { quotes, status } = useQuotes(allSymbols, { interval: '5m', every: 60_000 });
  const pf = computePortfolio(state, quotes);
  const lessonsDone = LESSONS.filter((l) => state.lessons[l.id]?.done).length;

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-copy">
          <h1 className="serif">
            Practice trading with <em>real prices</em> — and paper money.
          </h1>
          <p>
            Look up any stock, buy it with virtual cash, and learn how markets actually work.
            Nothing here is real money, so mistakes are free.
          </p>
          <SearchBox big />
        </div>
        <aside className="card account-card">
          <h3 className="card-title">Your paper account</h3>
          <div className="account-value mono">{vmoney(pf.totalValue)}</div>
          <div className={`account-return mono ${changeClass(pf.totalReturn)}`}>
            {vmoney(pf.totalReturn, { sign: true })} ({pct(pf.totalReturnPct)}) all time
          </div>
          <dl className="account-rows">
            <div><dt>Cash</dt><dd className="mono">{vmoney(state.cash)}</dd></div>
            <div><dt>Invested</dt><dd className="mono">{vmoney(pf.holdingsValue)}</dd></div>
            <div><dt>Positions</dt><dd className="mono">{posSymbols.length}</dd></div>
          </dl>
          <Link className="btn-ghost" to="/portfolio">View portfolio →</Link>
        </aside>
      </section>

      <section>
        <h2 className="rule-title serif">The Big Board</h2>
        <div className="indices">
          {INDICES.map(({ sym, label }) => {
            const q = quotes[sym];
            return (
              <Link key={sym} to={`/stock/${encodeURIComponent(sym)}`} className="card index-card">
                <span className="index-label">{label}</span>
                <span className="index-price mono">{q ? price(q.price) : '…'}</span>
                <span className={`mono ${changeClass(q?.change)}`}>
                  {q ? `${pct(q.changePct)}` : ''}
                </span>
                {q && <Sparkline series={q.series} previousClose={q.previousClose} width={150} height={36} />}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="split">
        <div>
          <h2 className="rule-title serif">Watchlist</h2>
          {status === 'error' && !Object.keys(quotes).length ? (
            <div className="card empty-card">Couldn&rsquo;t load quotes — check your connection and refresh.</div>
          ) : (
            <table className="table watch-table">
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th className="hide-sm">Trend</th>
                  <th className="num">Price</th>
                  <th className="num">Today</th>
                  <th aria-label="actions" />
                </tr>
              </thead>
              <tbody>
                {watchSymbols.map((sym) => {
                  const q = quotes[sym];
                  const held = !!state.positions[sym];
                  return (
                    <tr key={sym} onClick={() => nav(`/stock/${encodeURIComponent(sym)}`)}>
                      <td>
                        <span className="mono sym">{sym}</span>
                        {held && <span className="chip-held">held</span>}
                        <span className="name">{nameFor(sym)}</span>
                      </td>
                      <td className="hide-sm">
                        {q && <Sparkline series={q.series} previousClose={q.previousClose} />}
                      </td>
                      <td className="num mono">{q ? price(q.price) : '…'}</td>
                      <td className={`num mono ${changeClass(q?.change)}`}>
                        {q ? pct(q.changePct) : ''}
                      </td>
                      <td className="num">
                        <button
                          className="star on"
                          title="Remove from watchlist"
                          onClick={(e) => {
                            e.stopPropagation();
                            dispatch({ type: 'TOGGLE_WATCH', symbol: sym });
                          }}
                        >
                          ★
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
          <p className="hint">Search any ticker above, then star it on its page to watch it here.</p>
        </div>

        <div className="stack">
          <div className="card promo-card">
            <h3 className="card-title">New to the market?</h3>
            <p>
              Eight short lessons take you from &ldquo;what is a stock?&rdquo; to reading candlestick
              charts and valuing companies.
            </p>
            <div className="progress">
              <div className="progress-bar" style={{ width: `${(lessonsDone / LESSONS.length) * 100}%` }} />
            </div>
            <p className="hint">{lessonsDone} of {LESSONS.length} lessons complete</p>
            <Link className="btn-primary" to="/learn">
              {lessonsDone === 0 ? 'Start Lesson 1' : 'Continue learning'} →
            </Link>
          </div>
          <div className="card promo-card">
            <h3 className="card-title">How PaperMarket works</h3>
            <ol className="howto">
              <li>You get <strong>{vmoney(STARTING_CASH)}</strong> of virtual cash.</li>
              <li>Prices are <strong>live from real markets</strong>.</li>
              <li>Buy and sell with zero risk — it&rsquo;s all paper.</li>
              <li>Track your P&amp;L and learn from every trade.</li>
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
