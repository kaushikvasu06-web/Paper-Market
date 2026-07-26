// Portfolio: summary, holdings, allocation, equity curve, order history.

import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Donut from '../components/Donut';
import EquityChart from '../components/EquityChart';
import InfoTip from '../components/InfoTip';
import { useStore, computePortfolio, STARTING_CASH } from '../lib/store';
import { useQuotes } from '../lib/useQuotes';
import { vmoney, price, pct, changeClass, shares as fmtShares, dateTime } from '../lib/format';

export default function Portfolio() {
  const { state, dispatch } = useStore();
  const nav = useNavigate();
  const symbols = Object.keys(state.positions);
  const { quotes, status } = useQuotes(symbols, { every: 60_000 });
  const pf = computePortfolio(state, quotes);

  // Sample the equity curve whenever fresh numbers are available.
  useEffect(() => {
    if (status === 'ready' && Number.isFinite(pf.totalValue)) {
      dispatch({ type: 'SNAPSHOT', t: Date.now(), value: pf.totalValue });
    }
  }, [status, pf.totalValue, dispatch]);

  function reset() {
    if (
      window.confirm(
        'Reset your paper account? Positions and history are wiped and cash returns to V$100,000. (Lesson progress is kept.)'
      )
    ) {
      dispatch({ type: 'RESET' });
    }
  }

  const slices = [
    ...pf.rows.map((r) => ({ label: r.symbol, value: r.value })),
    { label: 'Cash', value: state.cash, color: '#a49b85' },
  ].filter((s) => s.value > 0.005);

  return (
    <div className="page">
      <header className="page-head">
        <h1 className="serif">Your paper portfolio</h1>
        <button className="btn-ghost danger" onClick={reset}>Reset account</button>
      </header>

      <section className="summary-cards">
        <div className="card sum-card">
          <dt>Total value</dt>
          <dd className="mono big">{vmoney(pf.totalValue)}</dd>
          <span className={`mono ${changeClass(pf.totalReturn)}`}>
            {vmoney(pf.totalReturn, { sign: true })} ({pct(pf.totalReturnPct)}) since start
          </span>
        </div>
        <div className="card sum-card">
          <dt>Cash</dt>
          <dd className="mono big">{vmoney(state.cash)}</dd>
          <span className="hint-inline">ready to invest</span>
        </div>
        <div className="card sum-card">
          <dt>Day change <InfoTip term="Previous close" /></dt>
          <dd className={`mono big ${changeClass(pf.dayChange)}`}>{vmoney(pf.dayChange, { sign: true })}</dd>
          <span className="hint-inline">across your holdings</span>
        </div>
        <div className="card sum-card">
          <dt>Unrealized P&amp;L <InfoTip term="Unrealized P&L" /></dt>
          <dd className={`mono big ${changeClass(pf.unrealized)}`}>{vmoney(pf.unrealized, { sign: true })}</dd>
          <span className="hint-inline">open positions</span>
        </div>
        <div className="card sum-card">
          <dt>Realized P&amp;L <InfoTip term="Realized P&L" /></dt>
          <dd className={`mono big ${changeClass(state.realized)}`}>{vmoney(state.realized, { sign: true })}</dd>
          <span className="hint-inline">locked in by selling</span>
        </div>
      </section>

      <section className="split">
        <div>
          <h2 className="rule-title serif">Holdings</h2>
          {pf.rows.length === 0 ? (
            <div className="card empty-card">
              <p>
                No positions yet. You have <strong className="mono">{vmoney(state.cash)}</strong> of
                virtual cash waiting.
              </p>
              <Link className="btn-primary" to="/">Find your first stock →</Link>
            </div>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th className="num">Shares</th>
                  <th className="num">Avg cost <InfoTip term="Average cost" /></th>
                  <th className="num">Last</th>
                  <th className="num">Value</th>
                  <th className="num">P&amp;L</th>
                  <th className="num hide-sm">Weight</th>
                </tr>
              </thead>
              <tbody>
                {pf.rows
                  .slice()
                  .sort((a, b) => b.value - a.value)
                  .map((r) => (
                    <tr key={r.symbol} onClick={() => nav(`/stock/${encodeURIComponent(r.symbol)}`)}>
                      <td>
                        <span className="mono sym">{r.symbol}</span>
                        <span className="name">{r.name}</span>
                      </td>
                      <td className="num mono">{fmtShares(r.shares)}</td>
                      <td className="num mono">{price(r.avg)}</td>
                      <td className="num mono">{r.last != null ? price(r.last) : '…'}</td>
                      <td className="num mono">{vmoney(r.value)}</td>
                      <td className={`num mono ${changeClass(r.unrealized)}`}>
                        {vmoney(r.unrealized, { sign: true })}
                        <small className="pct"> {pct(r.unrealizedPct)}</small>
                      </td>
                      <td className="num mono hide-sm">
                        {pf.totalValue ? ((r.value / pf.totalValue) * 100).toFixed(1) : '—'}%
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}

          <h2 className="rule-title serif">Account value over time</h2>
          <div className="card chart-card">
            <EquityChart snapshots={state.snapshots} />
          </div>
        </div>

        <div className="stack">
          {slices.length > 1 && (
            <div className="card">
              <h3 className="card-title">Allocation <InfoTip term="Diversification" /></h3>
              <Donut slices={slices} />
              {pf.rows.length > 0 && pf.rows[0].value / pf.totalValue > 0.5 && (
                <p className="hint">
                  Over half your account rides on one position — Lesson 6 has thoughts on that.
                </p>
              )}
            </div>
          )}
          <div className="card promo-card">
            <h3 className="card-title">Benchmark yourself</h3>
            <p>
              Started with <strong className="mono">{vmoney(STARTING_CASH)}</strong>. Would simply
              holding <Link to="/stock/SPY">SPY</Link> have done better? Most pros lose that bet —
              see Lesson 6.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="rule-title serif">Order history</h2>
        {state.orders.length === 0 ? (
          <div className="card empty-card">No trades yet — your order history will appear here.</div>
        ) : (
          <table className="table orders-table">
            <thead>
              <tr>
                <th>When</th>
                <th>Side</th>
                <th>Symbol</th>
                <th className="num">Shares</th>
                <th className="num">Price</th>
                <th className="num">Total</th>
                <th className="num">Realized P&amp;L</th>
              </tr>
            </thead>
            <tbody>
              {state.orders.map((o) => (
                <tr key={o.id} onClick={() => nav(`/stock/${encodeURIComponent(o.symbol)}`)}>
                  <td className="mono when">{dateTime(o.t)}</td>
                  <td><span className={`chip-side ${o.side.toLowerCase()}`}>{o.side}</span></td>
                  <td className="mono sym">{o.symbol}</td>
                  <td className="num mono">{fmtShares(o.shares)}</td>
                  <td className="num mono">{price(o.price)}</td>
                  <td className="num mono">{vmoney(o.total)}</td>
                  <td className={`num mono ${o.realized != null ? changeClass(o.realized) : ''}`}>
                    {o.realized != null ? vmoney(o.realized, { sign: true }) : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
